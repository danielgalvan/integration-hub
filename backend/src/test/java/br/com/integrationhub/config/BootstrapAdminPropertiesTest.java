package br.com.integrationhub.config;

import org.junit.jupiter.api.Test;
import org.springframework.boot.context.properties.bind.Bindable;
import org.springframework.boot.context.properties.bind.Binder;
import org.springframework.boot.context.properties.source.MapConfigurationPropertySource;
import org.springframework.boot.env.YamlPropertySourceLoader;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;
import org.springframework.core.io.FileSystemResource;

import java.util.LinkedHashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class BootstrapAdminPropertiesTest {

    @Test
    void deveManterDesabilitadoPorPadrao() {
        BootstrapAdminProperties properties = new BootstrapAdminProperties();

        assertFalse(properties.isEnabled());
        assertFalse(properties.hasEnabledEnvironmentOverride());
        assertEquals("admin", properties.getUsername());
        assertEquals("Administrador", properties.getName());
        assertEquals("", properties.getPassword());
    }

    @Test
    void deveFazerBindingDasConfiguracoesGlobaisLegadasDoYaml() throws Exception {
        StandardEnvironment environment = new StandardEnvironment();
        environment.getPropertySources().addFirst(
                new SystemEnvironmentPropertySource(
                        "bootstrap-test-environment",
                        Map.of(
                                "BOOTSTRAP_ADMIN_ENABLED", "true",
                                "BOOTSTRAP_ADMIN_USERNAME", "operador",
                                "BOOTSTRAP_ADMIN_NAME", "Operador Inicial",
                                "BOOTSTRAP_ADMIN_EMAIL", "ops@example.test",
                                "BOOTSTRAP_ADMIN_PASSWORD", "segredo-nao-logar"
                        )
                )
        );
        environment.getPropertySources().addLast(
                new YamlPropertySourceLoader()
                        .load(
                                "application",
                                new FileSystemResource(
                                        "src/main/resources/application.yml"
                                )
                        )
                        .getFirst()
        );

        BootstrapAdminProperties properties = Binder.get(environment)
                .bind(
                        "integration-hub.bootstrap.admin",
                        Bindable.of(BootstrapAdminProperties.class)
                )
                .orElseThrow(IllegalStateException::new);

        assertTrue(properties.isEnabled());
        assertEquals("operador", properties.getUsername());
        assertEquals("Operador Inicial", properties.getName());
        assertEquals("ops@example.test", properties.getEmail());
        assertEquals("segredo-nao-logar", properties.getPassword());
    }

    @Test
    void deveAplicarConfiguracaoEspecificaEPrecedenciaPorCampo() {
        BootstrapAdminProperties properties = bind(Map.ofEntries(
                Map.entry("integration-hub.bootstrap.admin.enabled", "true"),
                Map.entry("integration-hub.bootstrap.admin.username", "global"),
                Map.entry("integration-hub.bootstrap.admin.name", "Global"),
                Map.entry("integration-hub.bootstrap.admin.email", "global@example.test"),
                Map.entry("integration-hub.bootstrap.admin.password", "global-password"),
                Map.entry("integration-hub.bootstrap.admin.environments.local.enabled", "false"),
                Map.entry("integration-hub.bootstrap.admin.environments.cloud.enabled", "true"),
                Map.entry("integration-hub.bootstrap.admin.environments.cloud.username", "cloud-admin"),
                Map.entry("integration-hub.bootstrap.admin.environments.cloud.name", "Cloud Admin"),
                Map.entry("integration-hub.bootstrap.admin.environments.cloud.email", "cloud@example.test"),
                Map.entry("integration-hub.bootstrap.admin.environments.cloud.password", "cloud-password")
        ));

        BootstrapAdminProperties.EffectiveSettings local =
                properties.resolve("local");
        BootstrapAdminProperties.EffectiveSettings cloud =
                properties.resolve("cloud");

        assertFalse(local.isEnabled());
        assertEquals("global", local.getUsername());
        assertEquals("global-password", local.getPassword());
        assertTrue(cloud.isEnabled());
        assertEquals("cloud-admin", cloud.getUsername());
        assertEquals("Cloud Admin", cloud.getName());
        assertEquals("cloud@example.test", cloud.getEmail());
        assertEquals("cloud-password", cloud.getPassword());
        assertEquals(
                "integration-hub.bootstrap.admin.environments.cloud.password",
                properties.propertyPath("cloud", "password")
        );
        assertEquals(
                "integration-hub.bootstrap.admin.password",
                properties.propertyPath("local", "password")
        );
    }

    @Test
    void devePermitirHabilitacaoIndividualComConfiguracaoGlobalDesabilitada() {
        BootstrapAdminProperties properties = bind(Map.of(
                "integration-hub.bootstrap.admin.enabled", "false",
                "integration-hub.bootstrap.admin.environments.tenant-a.enabled", "true"
        ));

        assertTrue(properties.resolve("tenant-a").isEnabled());
        assertTrue(properties.resolve("tenant-a").getPassword().isEmpty());
        assertFalse(properties.resolve("tenant-b").isEnabled());
        assertNull(properties.getEnvironments().get("tenant-b"));
        assertTrue(properties.hasEnabledEnvironmentOverride());
    }

    @Test
    void senhaEspecificaExplicitamenteVaziaNaoFazFallbackGlobal() {
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("integration-hub.bootstrap.admin.password", "global-password");
        values.put("integration-hub.bootstrap.admin.environments.tenant-a.password", "");
        BootstrapAdminProperties properties = bind(values);

        assertEquals("", properties.resolve("tenant-a").getPassword());
        assertEquals(
                "integration-hub.bootstrap.admin.environments.tenant-a.password",
                properties.propertyPath("tenant-a", "password")
        );
    }

    private BootstrapAdminProperties bind(Map<String, ?> properties) {
        return new Binder(new MapConfigurationPropertySource(properties))
                .bind(
                        "integration-hub.bootstrap.admin",
                        Bindable.of(BootstrapAdminProperties.class)
                )
                .orElseThrow(IllegalStateException::new);
    }
}
