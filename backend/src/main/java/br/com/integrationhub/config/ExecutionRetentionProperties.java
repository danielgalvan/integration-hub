package br.com.integrationhub.config;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.scheduling.support.CronExpression;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "integration-hub.execution-retention")
public class ExecutionRetentionProperties {

    private boolean enabled = true;

    @Min(1)
    private int retentionDays = 90;

    @Min(1)
    @Max(10_000)
    private int batchSize = 1_000;

    @NotBlank
    private String cron = "0 0 3 * * *";

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public int getRetentionDays() {
        return retentionDays;
    }

    public void setRetentionDays(int retentionDays) {
        this.retentionDays = retentionDays;
    }

    public int getBatchSize() {
        return batchSize;
    }

    public void setBatchSize(int batchSize) {
        this.batchSize = batchSize;
    }

    public String getCron() {
        return cron;
    }

    public void setCron(String cron) {
        this.cron = cron;
    }

    @AssertTrue(message = "cron deve ser uma expressão Spring válida")
    public boolean isCronValid() {
        return cron != null && CronExpression.isValidExpression(cron);
    }
}
