package br.com.integrationhub.integration.service;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.config.ExecutionRetentionProperties;
import br.com.integrationhub.integration.repository.ExecutionRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

class ExecutionRetentionJobTest {

    private ExecutionRepository executionRepository;
    private ExecutionRetentionProperties properties;
    private DataSourceProperties dataSourceProperties;
    private ExecutionRetentionJob job;

    @BeforeEach
    void setUp() {
        executionRepository = mock(ExecutionRepository.class);
        properties = new ExecutionRetentionProperties();
        dataSourceProperties = dataSourceProperties("cloud");
        job = new ExecutionRetentionJob(
                executionRepository,
                properties,
                dataSourceProperties
        );
    }

    @Test
    void deveApagarEmLotesAteNaoHaverMaisRegistrosElegiveis() {
        LocalDateTime now = LocalDateTime.of(2026, 11, 27, 3, 0);
        LocalDateTime cutoff = now.minusDays(90);
        when(executionRepository.deleteFinalizedBefore(cutoff, 1_000))
                .thenReturn(1_000, 250, 0);

        job.purgeExpiredExecutionsAt(now);

        verify(executionRepository, times(3))
                .deleteFinalizedBefore(cutoff, 1_000);
        verifyNoMoreInteractions(executionRepository);
    }

    @Test
    void deveConcluirSemRegistrosParaExcluir() {
        LocalDateTime now = LocalDateTime.of(2026, 11, 27, 3, 0);
        LocalDateTime cutoff = now.minusDays(90);

        job.purgeExpiredExecutionsAt(now);

        verify(executionRepository)
                .deleteFinalizedBefore(cutoff, 1_000);
        verifyNoMoreInteractions(executionRepository);
    }

    @Test
    void deveRegistrarEPropagarErroDuranteAExclusao() {
        LocalDateTime now = LocalDateTime.of(2026, 11, 27, 3, 0);
        LocalDateTime cutoff = now.minusDays(90);
        RuntimeException failure = new RuntimeException("Falha no banco");
        when(executionRepository.deleteFinalizedBefore(cutoff, 1_000))
                .thenThrow(failure);

        assertThrows(
                RuntimeException.class,
                () -> job.purgeExpiredExecutionsAt(now)
        );

        verify(executionRepository)
                .deleteFinalizedBefore(cutoff, 1_000);
    }

    @Test
    void deveUtilizarPeriodoELoteConfigurados() {
        properties.setRetentionDays(30);
        properties.setBatchSize(250);
        LocalDateTime now = LocalDateTime.of(2026, 11, 27, 3, 0);
        LocalDateTime cutoff = now.minusDays(30);

        job.purgeExpiredExecutionsAt(now);

        verify(executionRepository)
                .deleteFinalizedBefore(cutoff, 250);
    }

    @Test
    void deveExecutarRetencaoEmCadaAmbienteConfiguradoELimparContexto() {
        dataSourceProperties = dataSourceProperties(
                "development",
                "cloud"
        );
        job = new ExecutionRetentionJob(
                executionRepository,
                properties,
                dataSourceProperties
        );
        LocalDateTime now = LocalDateTime.of(2026, 11, 27, 3, 0);
        LocalDateTime cutoff = now.minusDays(90);
        List<String> selectedEnvironments = new ArrayList<>();
        when(executionRepository.deleteFinalizedBefore(cutoff, 1_000))
                .thenAnswer(invocation -> {
                    selectedEnvironments.add(EnvironmentContext.get());
                    return 0;
                });

        job.purgeExpiredExecutionsAt(now);

        verify(executionRepository, times(2))
                .deleteFinalizedBefore(cutoff, 1_000);
        assertEquals(List.of("development", "cloud"), selectedEnvironments);
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveContinuarNosOutrosAmbientesQuandoUmBancoFalhar() {
        dataSourceProperties = dataSourceProperties(
                "development",
                "cloud"
        );
        job = new ExecutionRetentionJob(
                executionRepository,
                properties,
                dataSourceProperties
        );
        LocalDateTime now = LocalDateTime.of(2026, 11, 27, 3, 0);
        LocalDateTime cutoff = now.minusDays(90);
        List<String> selectedEnvironments = new ArrayList<>();
        when(executionRepository.deleteFinalizedBefore(cutoff, 1_000))
                .thenAnswer(invocation -> {
                    String environment = EnvironmentContext.get();
                    selectedEnvironments.add(environment);
                    if ("development".equals(environment)) {
                        throw new RuntimeException("Falha no banco local");
                    }
                    return 0;
                });

        IllegalStateException failure = assertThrows(
                IllegalStateException.class,
                () -> job.purgeExpiredExecutionsAt(now)
        );

        assertEquals(0, failure.getSuppressed().length);
        assertEquals(List.of("development", "cloud"), selectedEnvironments);
        assertNull(EnvironmentContext.get());
    }

    private DataSourceProperties dataSourceProperties(String... environments) {
        DataSourceProperties properties = new DataSourceProperties();
        Map<String, DataSourceProperties.ConnectionProperties> connections =
                new LinkedHashMap<>();

        for (String environment : environments) {
            connections.put(
                    environment,
                    new DataSourceProperties.ConnectionProperties()
            );
        }

        properties.setConnections(connections);
        return properties;
    }
}
