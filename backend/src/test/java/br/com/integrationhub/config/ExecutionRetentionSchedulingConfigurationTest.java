package br.com.integrationhub.config;

import br.com.integrationhub.integration.service.ExecutionRetentionJob;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.scheduling.annotation.ScheduledAnnotationBeanPostProcessor;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;

class ExecutionRetentionSchedulingConfigurationTest {

    @Test
    void naoDeveRegistrarRotinaNemAgendamentoQuandoDesabilitada() {
        new ApplicationContextRunner()
                .withUserConfiguration(
                        ExecutionRetentionSchedulingConfiguration.class,
                        ExecutionRetentionJob.class
                )
                .withPropertyValues(
                        "integration-hub.execution-retention.enabled=false"
                )
                .run(context -> {
                    assertNull(context.getStartupFailure());
                    assertFalse(context.containsBean("executionRetentionJob"));
                    assertFalse(context.getBeansOfType(
                            ScheduledAnnotationBeanPostProcessor.class
                    ).size() > 0);
                });
    }
}
