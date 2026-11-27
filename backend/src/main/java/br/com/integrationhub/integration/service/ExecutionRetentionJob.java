package br.com.integrationhub.integration.service;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.config.ExecutionRetentionProperties;
import br.com.integrationhub.integration.repository.ExecutionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

@Component
@ConditionalOnProperty(
        prefix = "integration-hub.execution-retention",
        name = "enabled",
        havingValue = "true",
        matchIfMissing = true
)
public class ExecutionRetentionJob {

    private static final Logger logger =
            LoggerFactory.getLogger(ExecutionRetentionJob.class);

    private final ExecutionRepository executionRepository;
    private final ExecutionRetentionProperties properties;
    private final DataSourceProperties dataSourceProperties;

    public ExecutionRetentionJob(
            ExecutionRepository executionRepository,
            ExecutionRetentionProperties properties,
            DataSourceProperties dataSourceProperties) {

        this.executionRepository = executionRepository;
        this.properties = properties;
        this.dataSourceProperties = dataSourceProperties;
    }

    @Scheduled(
            cron = "${integration-hub.execution-retention.cron:0 0 3 * * *}"
    )
    public void purgeExpiredExecutions() {
        purgeExpiredExecutionsAt(LocalDateTime.now());
    }

    void purgeExpiredExecutionsAt(LocalDateTime startedAt) {

        LocalDateTime cutoff = startedAt.minusDays(
                properties.getRetentionDays()
        );
        long startedNanos = System.nanoTime();
        long deletedTotal = 0;

        logger.info(
                "Iniciando retenção do histórico de execuções. "
                        + "Retenção: {} dias; data de corte: {}; "
                        + "ambientes: {}",
                properties.getRetentionDays(),
                cutoff,
                dataSourceProperties.getConnections().keySet()
        );

        List<RuntimeException> failures = new ArrayList<>();

        for (String environment : dataSourceProperties
                .getConnections()
                .keySet()) {

            try {
                deletedTotal += purgeEnvironment(environment, cutoff);
            } catch (RuntimeException exception) {
                failures.add(exception);
            }
        }

        long durationMillis = elapsedMillis(startedNanos);

        if (failures.isEmpty()) {
            logger.info(
                    "Retenção do histórico de execuções concluída. "
                            + "Data de corte: {}; registros excluídos: {}; "
                            + "duração: {} ms",
                    cutoff,
                    deletedTotal,
                    durationMillis
            );
        } else {
            logger.error(
                    "Retenção do histórico de execuções concluída "
                            + "parcialmente. Data de corte: {}; registros "
                            + "excluídos: {}; ambientes com falha: {}; "
                            + "duração: {} ms",
                    cutoff,
                    deletedTotal,
                    failures.size(),
                    durationMillis
            );

            IllegalStateException failure = new IllegalStateException(
                    "Falha ao aplicar retenção em "
                            + failures.size()
                            + " ambiente(s) Oracle"
            );
            failures.forEach(failure::addSuppressed);
            throw failure;
        }
    }

    private long purgeEnvironment(
            String environment,
            LocalDateTime cutoff) {

        EnvironmentContext.set(environment);
        long startedNanos = System.nanoTime();
        long deletedTotal = 0;

        try {

            int deletedInBatch;

            do {
                deletedInBatch = executionRepository.deleteFinalizedBefore(
                        cutoff,
                        properties.getBatchSize()
                );
                deletedTotal += deletedInBatch;
            } while (deletedInBatch > 0);

            logger.info(
                    "Retenção do histórico de execuções concluída no "
                            + "ambiente {}. Data de corte: {}; registros "
                            + "excluídos: {}; duração: {} ms",
                    environment,
                    cutoff,
                    deletedTotal,
                    elapsedMillis(startedNanos)
            );

            return deletedTotal;

        } catch (RuntimeException exception) {

            logger.error(
                    "Falha na retenção do histórico de execuções no "
                            + "ambiente {}. Data de corte: {}; registros "
                            + "excluídos antes da falha: {}; duração: {} ms",
                    environment,
                    cutoff,
                    deletedTotal,
                    elapsedMillis(startedNanos),
                    exception
            );

            throw exception;

        } finally {

            EnvironmentContext.clear();
        }
    }

    private long elapsedMillis(long startedNanos) {
        return TimeUnit.NANOSECONDS.toMillis(
                System.nanoTime() - startedNanos
        );
    }
}
