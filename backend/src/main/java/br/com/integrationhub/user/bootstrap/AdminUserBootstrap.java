package br.com.integrationhub.user.bootstrap;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.user.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class AdminUserBootstrap implements CommandLineRunner {

    private static final Logger logger =
            LoggerFactory.getLogger(AdminUserBootstrap.class);

    private final UserService userService;
    private final DataSourceProperties dataSourceProperties;
    private final boolean enabled;
    private final String username;
    private final String name;
    private final String email;
    private final String password;

    public AdminUserBootstrap(
            UserService userService,
            DataSourceProperties dataSourceProperties,
            @Value("${integration-hub.bootstrap.admin.enabled:false}")
            boolean enabled,
            @Value("${integration-hub.bootstrap.admin.username:admin}")
            String username,
            @Value("${integration-hub.bootstrap.admin.name:Administrador}")
            String name,
            @Value("${integration-hub.bootstrap.admin.email:}")
            String email,
            @Value("${integration-hub.bootstrap.admin.password:}")
            String password
    ) {
        this.userService = userService;
        this.dataSourceProperties = dataSourceProperties;
        this.enabled = enabled;
        this.username = username;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    @Override
    public void run(String... args) {
        if (!enabled) {
            logger.info("Bootstrap do administrador desabilitado.");
            return;
        }

        var connections = dataSourceProperties.getConnections();
        if (connections == null || connections.isEmpty()) {
            logger.error(
                    "Bootstrap habilitado, mas nenhum ambiente Oracle está configurado."
            );
            throw new IllegalStateException(
                    "Bootstrap habilitado sem ambientes Oracle configurados"
            );
        }

        logger.info(
                "Bootstrap do administrador habilitado para {} ambiente(s).",
                connections.size()
        );

        List<RuntimeException> failures = new ArrayList<>();
        for (String environment : connections.keySet()) {
            bootstrapEnvironment(environment, failures);
        }

        if (!failures.isEmpty()) {
            IllegalStateException failure = new IllegalStateException(
                    "Bootstrap do administrador falhou em "
                            + failures.size()
                            + " ambiente(s) Oracle"
            );
            failures.forEach(failure::addSuppressed);
            throw failure;
        }
    }

    private void bootstrapEnvironment(
            String environment,
            List<RuntimeException> failures
    ) {
        try {
            EnvironmentContext.set(environment);
            logger.info(
                    "Verificando bootstrap do administrador no ambiente '{}'.",
                    environment
            );

            if (userService.count() > 0) {
                logger.info(
                        "Bootstrap ignorado no ambiente '{}': já existem usuários."
                                + " Nenhum dado foi alterado.",
                        environment
                );
                return;
            }

            validateRequiredConfiguration();
            userService.create(
                    username,
                    name,
                    email,
                    password,
                    "A",
                    "A"
            );

            logger.info(
                    "Administrador inicial criado no ambiente '{}'.",
                    environment
            );
        } catch (BootstrapConfigurationException exception) {
            logger.error(
                    "Configuração inválida para bootstrap no ambiente '{}': {}",
                    environment,
                    exception.getMessage()
            );
            failures.add(environmentFailure(environment, exception));
        } catch (RuntimeException exception) {
            logger.error(
                    "Falha no bootstrap do administrador no ambiente '{}'. "
                            + "Tipo do erro: {}",
                    environment,
                    exception.getClass().getSimpleName()
            );
            failures.add(environmentFailure(environment, exception));
        } finally {
            EnvironmentContext.clear();
        }
    }

    private void validateRequiredConfiguration() {
        requireProperty(
                username,
                "integration-hub.bootstrap.admin.username"
        );
        requireProperty(
                name,
                "integration-hub.bootstrap.admin.name"
        );
        requireProperty(
                password,
                "integration-hub.bootstrap.admin.password"
        );
    }

    private void requireProperty(String value, String property) {
        if (value == null || value.isBlank()) {
            throw new BootstrapConfigurationException(
                    "A propriedade '" + property
                            + "' é obrigatória para criar o primeiro administrador"
            );
        }
    }

    private RuntimeException environmentFailure(
            String environment,
            RuntimeException cause
    ) {
        return new IllegalStateException(
                "Falha no bootstrap do ambiente '" + environment
                        + "' (" + cause.getClass().getSimpleName() + ")"
        );
    }

    private static final class BootstrapConfigurationException
            extends IllegalStateException {

        private BootstrapConfigurationException(String message) {
            super(message);
        }
    }
}
