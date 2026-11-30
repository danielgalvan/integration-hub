package br.com.integrationhub.config;

import br.com.integrationhub.config.InitialSetupProperties.EnvironmentOverride;
import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class InitialSetupPropertiesTest {

    @Test
    void setupFicaDesabilitadoPorPadrao() {
        InitialSetupProperties properties = new InitialSetupProperties();

        assertFalse(properties.isEnabled());
        assertFalse(properties.resolve("tenant-a").isConfigured());
    }

    @Test
    void deveHerdarConfiguracaoGlobalQuandoOverrideForOmitido() {
        InitialSetupProperties properties = properties(true, "a".repeat(40));
        properties.setEnvironments(Map.of("tenant-a", new EnvironmentOverride()));

        var settings = properties.resolve("tenant-a");

        assertTrue(settings.isConfigured());
        assertEquals("a".repeat(40), settings.getToken());
    }

    @Test
    void configuracaoDeAmbientePodeDesabilitarSetupGlobal() {
        InitialSetupProperties properties = properties(true, "a".repeat(40));
        EnvironmentOverride override = new EnvironmentOverride();
        override.setEnabled(false);
        properties.setEnvironments(Map.of("tenant-a", override));

        assertFalse(properties.resolve("tenant-a").isConfigured());
    }

    @Test
    void habilitacaoPorAmbienteUsaTokenGlobalQuandoTokenForOmitido() {
        InitialSetupProperties properties = properties(false, "a".repeat(40));
        EnvironmentOverride override = new EnvironmentOverride();
        override.setEnabled(true);
        properties.setEnvironments(Map.of("tenant-a", override));

        assertTrue(properties.resolve("tenant-a").isConfigured());
    }

    @Test
    void tokenEspecificoVazioNaoFazFallbackParaOTokenGlobal() {
        InitialSetupProperties properties = properties(true, "a".repeat(40));
        EnvironmentOverride override = new EnvironmentOverride();
        override.setToken("");
        properties.setEnvironments(Map.of("tenant-a", override));

        var settings = properties.resolve("tenant-a");

        assertEquals("", settings.getToken());
        assertFalse(settings.isConfigured());
    }

    @Test
    void tokenEspecificoPodeAutorizarSomenteUmAmbiente() {
        InitialSetupProperties properties = properties(false, "");
        EnvironmentOverride override = new EnvironmentOverride();
        override.setEnabled(true);
        override.setToken("b".repeat(44));
        properties.setEnvironments(Map.of("tenant-a", override));

        assertTrue(properties.resolve("tenant-a").isConfigured());
        assertFalse(properties.resolve("tenant-b").isConfigured());
    }

    @Test
    void tokenPrecisaTerEntre32E512Caracteres() {
        assertFalse(InitialSetupProperties.isStrongTokenConfigured(null));
        assertFalse(InitialSetupProperties.isStrongTokenConfigured("a".repeat(31)));
        assertTrue(InitialSetupProperties.isStrongTokenConfigured("a".repeat(32)));
        assertTrue(InitialSetupProperties.isStrongTokenConfigured("a".repeat(512)));
        assertFalse(InitialSetupProperties.isStrongTokenConfigured("a".repeat(513)));
    }

    private InitialSetupProperties properties(boolean enabled, String token) {
        InitialSetupProperties properties = new InitialSetupProperties();
        properties.setEnabled(enabled);
        properties.setToken(token);
        return properties;
    }
}
