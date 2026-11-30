package br.com.integrationhub.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;

@Component
@ConfigurationProperties(prefix = "integration-hub.setup")
public class InitialSetupProperties {

    private boolean enabled;
    private String token = "";
    private Map<String, EnvironmentOverride> environments = new LinkedHashMap<>();

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Map<String, EnvironmentOverride> getEnvironments() {
        return environments;
    }

    public void setEnvironments(Map<String, EnvironmentOverride> environments) {
        this.environments = environments == null
                ? new LinkedHashMap<>()
                : new LinkedHashMap<>(environments);
    }

    public EffectiveSettings resolve(String environment) {
        EnvironmentOverride override = environments.get(environment);
        boolean resolvedEnabled = override != null && override.getEnabled() != null
                ? override.getEnabled()
                : enabled;
        String resolvedToken = override != null && override.getToken() != null
                ? override.getToken()
                : token;

        return new EffectiveSettings(resolvedEnabled, resolvedToken);
    }

    public static boolean isStrongTokenConfigured(String token) {
        return token != null && token.length() >= 32 && token.length() <= 512;
    }

    public static class EnvironmentOverride {

        private Boolean enabled;
        private String token;

        public Boolean getEnabled() {
            return enabled;
        }

        public void setEnabled(Boolean enabled) {
            this.enabled = enabled;
        }

        public String getToken() {
            return token;
        }

        public void setToken(String token) {
            this.token = token;
        }
    }

    public static class EffectiveSettings {

        private final boolean enabled;
        private final String token;

        private EffectiveSettings(boolean enabled, String token) {
            this.enabled = enabled;
            this.token = token;
        }

        public boolean isEnabled() {
            return enabled;
        }

        public String getToken() {
            return token;
        }

        public boolean isConfigured() {
            return enabled && isStrongTokenConfigured(token);
        }
    }
}
