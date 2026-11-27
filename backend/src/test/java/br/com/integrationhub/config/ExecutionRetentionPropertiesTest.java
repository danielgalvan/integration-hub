package br.com.integrationhub.config;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;

import static org.junit.jupiter.api.Assertions.*;

class ExecutionRetentionPropertiesTest {

    private final ApplicationContextRunner contextRunner =
            new ApplicationContextRunner()
                    .withUserConfiguration(
                            ExecutionRetentionPropertiesConfiguration.class
                    );

    @Test
    void deveAplicarValoresPadrao() {
        contextRunner.run(context -> {
            assertNull(context.getStartupFailure());
            ExecutionRetentionProperties properties = context.getBean(
                    ExecutionRetentionProperties.class
            );

            assertTrue(properties.isEnabled());
            assertEquals(90, properties.getRetentionDays());
            assertEquals(1_000, properties.getBatchSize());
            assertEquals("0 0 3 * * *", properties.getCron());
        });
    }

    @Test
    void deveLerValoresConfigurados() {
        contextRunner
                .withPropertyValues(
                        "integration-hub.execution-retention.enabled=false",
                        "integration-hub.execution-retention.retention-days=45",
                        "integration-hub.execution-retention.batch-size=500",
                        "integration-hub.execution-retention.cron=0 30 2 * * *"
                )
                .run(context -> {
                    assertNull(context.getStartupFailure());
                    ExecutionRetentionProperties properties = context.getBean(
                            ExecutionRetentionProperties.class
                    );

                    assertFalse(properties.isEnabled());
                    assertEquals(45, properties.getRetentionDays());
                    assertEquals(500, properties.getBatchSize());
                    assertEquals("0 30 2 * * *", properties.getCron());
                });
    }

    @Test
    void deveRejeitarPeriodoDeRetencaoMenorQueUmDia() {
        contextRunner
                .withPropertyValues(
                        "integration-hub.execution-retention.retention-days=0"
                )
                .run(context -> assertNotNull(context.getStartupFailure()));
    }

    @Test
    void deveRejeitarLoteForaDoIntervaloPermitido() {
        contextRunner
                .withPropertyValues(
                        "integration-hub.execution-retention.batch-size=10001"
                )
                .run(context -> assertNotNull(context.getStartupFailure()));
    }

    @Test
    void deveRejeitarExpressaoCronInvalida() {
        contextRunner
                .withPropertyValues(
                        "integration-hub.execution-retention.cron=not-a-cron"
                )
                .run(context -> assertNotNull(context.getStartupFailure()));
    }
}
