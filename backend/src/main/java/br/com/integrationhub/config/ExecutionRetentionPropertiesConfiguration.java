package br.com.integrationhub.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
@EnableConfigurationProperties(ExecutionRetentionProperties.class)
public class ExecutionRetentionPropertiesConfiguration {
}
