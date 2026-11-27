package br.com.integrationhub.config;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

@Configuration(proxyBeanMethods = false)
@EnableScheduling
@ConditionalOnProperty(
        prefix = "integration-hub.execution-retention",
        name = "enabled",
        havingValue = "true",
        matchIfMissing = true
)
public class ExecutionRetentionSchedulingConfiguration {
}
