package br.com.integrationhub.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;

@Component
@ConfigurationProperties(prefix = "integration-hub.bootstrap.admin")
public class BootstrapAdminProperties {

    private boolean enabled;
    private String username = "admin";
    private String name = "Administrador";
    private String email = "";
    private String password = "";
    private Map<String, EnvironmentOverride> environments =
            new LinkedHashMap<>();

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Map<String, EnvironmentOverride> getEnvironments() {
        return environments;
    }

    public void setEnvironments(
            Map<String, EnvironmentOverride> environments
    ) {
        this.environments = environments == null
                ? new LinkedHashMap<>()
                : new LinkedHashMap<>(environments);
    }

    public boolean hasEnabledEnvironmentOverride() {
        return environments.values().stream()
                .anyMatch(override -> Boolean.TRUE.equals(
                        override.getEnabled()
                ));
    }

    public EffectiveSettings resolve(String environment) {
        EnvironmentOverride override = environments.get(environment);
        boolean resolvedEnabled = override != null
                && override.getEnabled() != null
                ? override.getEnabled()
                : enabled;

        return new EffectiveSettings(
                resolvedEnabled,
                valueOrGlobal(
                        override == null ? null : override.getUsername(),
                        username
                ),
                valueOrGlobal(
                        override == null ? null : override.getName(),
                        name
                ),
                valueOrGlobal(
                        override == null ? null : override.getEmail(),
                        email
                ),
                valueOrGlobal(
                        override == null ? null : override.getPassword(),
                        password
                )
        );
    }

    public String propertyPath(String environment, String property) {
        EnvironmentOverride override = environments.get(environment);
        if (override != null && hasOverrideValue(override, property)) {
            return "integration-hub.bootstrap.admin.environments."
                    + environment + "." + property;
        }
        return "integration-hub.bootstrap.admin." + property;
    }

    private String valueOrGlobal(String specificValue, String globalValue) {
        return specificValue == null ? globalValue : specificValue;
    }

    private boolean hasOverrideValue(
            EnvironmentOverride override,
            String property
    ) {
        return switch (property) {
            case "username" -> override.getUsername() != null;
            case "name" -> override.getName() != null;
            case "email" -> override.getEmail() != null;
            case "password" -> override.getPassword() != null;
            default -> false;
        };
    }

    public static class EnvironmentOverride {

        private Boolean enabled;
        private String username;
        private String name;
        private String email;
        private String password;

        public Boolean getEnabled() {
            return enabled;
        }

        public void setEnabled(Boolean enabled) {
            this.enabled = enabled;
        }

        public String getUsername() {
            return username;
        }

        public void setUsername(String username) {
            this.username = username;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }

    public static class EffectiveSettings {

        private final boolean enabled;
        private final String username;
        private final String name;
        private final String email;
        private final String password;

        private EffectiveSettings(
                boolean enabled,
                String username,
                String name,
                String email,
                String password
        ) {
            this.enabled = enabled;
            this.username = username;
            this.name = name;
            this.email = email;
            this.password = password;
        }

        public boolean isEnabled() {
            return enabled;
        }

        public String getUsername() {
            return username;
        }

        public String getName() {
            return name;
        }

        public String getEmail() {
            return email;
        }

        public String getPassword() {
            return password;
        }
    }
}
