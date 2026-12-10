package br.com.integrationhub.user.bootstrap;

import br.com.integrationhub.config.BootstrapAdminProperties;
import br.com.integrationhub.config.BootstrapAdminProperties.EffectiveSettings;
import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.security.PasswordPolicy;
import br.com.integrationhub.security.PasswordPolicy.Violation;
import br.com.integrationhub.user.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.stereotype.Component;

import java.net.ConnectException;
import java.net.SocketException;
import java.net.SocketTimeoutException;
import java.net.UnknownHostException;
import java.sql.SQLException;
import java.sql.SQLNonTransientConnectionException;
import java.sql.SQLRecoverableException;
import java.sql.SQLTransientConnectionException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.IdentityHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;

@Component
public class AdminUserBootstrap implements CommandLineRunner {

    private static final Logger logger =
            LoggerFactory.getLogger(AdminUserBootstrap.class);

    private final UserService userService;
    private final DataSourceProperties dataSourceProperties;
    private final BootstrapAdminProperties bootstrapProperties;

    public AdminUserBootstrap(
            UserService userService,
            DataSourceProperties dataSourceProperties,
            BootstrapAdminProperties bootstrapProperties
    ) {
        this.userService = userService;
        this.dataSourceProperties = dataSourceProperties;
        this.bootstrapProperties = bootstrapProperties;
    }

    @Override
    public void run(String... args) {
        Map<String, DataSourceProperties.ConnectionProperties> connections =
                dataSourceProperties.getConnections();

        if (connections == null || connections.isEmpty()) {
            handleNoConfiguredEnvironments();
            return;
        }

        List<RuntimeException> failures = new ArrayList<>();
        validateConfiguredEnvironmentOverrides(connections, failures);

        logger.info(
                "Iniciando bootstrap para {} ambiente(s) Oracle configurado(s).",
                connections.size()
        );

        for (String environment : connections.keySet()) {
            EffectiveSettings settings =
                    bootstrapProperties.resolve(environment);

            if (!settings.isEnabled()) {
                logger.info(
                        "Bootstrap desabilitado para o ambiente '{}'.",
                        environment
                );
                continue;
            }

            bootstrapEnvironment(environment, settings, failures);
        }

        if (!failures.isEmpty()) {
            IllegalStateException failure = new IllegalStateException(
                    "Bootstrap do administrador falhou em "
                            + failures.size()
                            + " ambiente(s) ou configuração(ões)"
            );
            failures.forEach(failure::addSuppressed);
            logger.error(
                    "Bootstrap incompleto: {} falha(s). A inicialização será interrompida.",
                    failures.size()
            );
            throw failure;
        }
    }

    private void handleNoConfiguredEnvironments() {
        if (bootstrapProperties.isEnabled()
                || bootstrapProperties.hasEnabledEnvironmentOverride()) {
            String message = "Falha no bootstrap; etapa=validação de configuração; "
                    + "categoria=configuração; tipo=BootstrapConfigurationException; "
                    + "propriedade=integration-hub.datasource.connections; "
                    + "motivo=nenhum ambiente Oracle configurado";
            logger.error(message);
            throw new IllegalStateException(message);
        }

        logger.info(
                "Bootstrap desabilitado; nenhum ambiente Oracle está configurado."
        );
    }

    private void validateConfiguredEnvironmentOverrides(
            Map<String, DataSourceProperties.ConnectionProperties> connections,
            List<RuntimeException> failures
    ) {
        Set<String> unknownEnvironments = new TreeSet<>(
                bootstrapProperties.getEnvironments().keySet()
        );
        unknownEnvironments.removeAll(connections.keySet());

        for (String environment : unknownEnvironments) {
            String message = "Falha no bootstrap; etapa=validação de configuração; "
                    + "categoria=configuração; tipo=BootstrapConfigurationException; "
                    + "propriedade='integration-hub.bootstrap.admin.environments."
                    + environment
                    + "'; motivo=ambiente não configurado em "
                    + "integration-hub.datasource.connections";
            logger.error(message);
            failures.add(new IllegalStateException(message));
        }
    }

    private void bootstrapEnvironment(
            String environment,
            EffectiveSettings settings,
            List<RuntimeException> failures
    ) {
        BootstrapStage stage = BootstrapStage.USER_COUNT;
        try {
            EnvironmentContext.set(environment);
            logger.info(
                    "Bootstrap habilitado para o ambiente '{}'; verificando usuários existentes.",
                    environment
            );

            if (userService.count() > 0) {
                logger.info(
                        "Bootstrap ignorado no ambiente '{}': já existem usuários; "
                                + "nenhum dado será alterado.",
                        environment
                );
                return;
            }

            stage = BootstrapStage.CONFIGURATION;
            validateRequiredConfiguration(environment, settings);

            stage = BootstrapStage.PERSISTENCE;
            boolean created = userService.createFirstAdministrator(
                    settings.getUsername(),
                    settings.getName(),
                    settings.getEmail(),
                    settings.getPassword(),
                    true
            );

            if (!created) {
                logger.info(
                        "Bootstrap ignorado no ambiente '{}': outro processo "
                                + "criou o primeiro usuário durante a inicialização.",
                        environment
                );
                return;
            }

            logger.info(
                    "Administrador inicial criado no ambiente '{}'.",
                    environment
            );
        } catch (BootstrapConfigurationException exception) {
            String message = "Falha no bootstrap do ambiente '"
                    + environment + "'; etapa=configuração; categoria=configuração; "
                    + "tipo=BootstrapConfigurationException; propriedade='"
                    + exception.property()
                    + "'; motivo="
                    + exception.reason();
            logger.error(message);
            failures.add(new IllegalStateException(message));
        } catch (RuntimeException exception) {
            FailureDiagnostic diagnostic = diagnoseFailure(
                    environment,
                    stage,
                    exception
            );
            logger.error(diagnostic.message());
            failures.add(new IllegalStateException(diagnostic.message()));
        } finally {
            EnvironmentContext.clear();
        }
    }

    private void validateRequiredConfiguration(
            String environment,
            EffectiveSettings settings
    ) {
        requireProperty(
                bootstrapProperties.propertyPath(environment, "username"),
                settings.getUsername()
        );
        requireProperty(
                bootstrapProperties.propertyPath(environment, "name"),
                settings.getName()
        );

        String passwordProperty =
                bootstrapProperties.propertyPath(environment, "password");
        Violation violation = PasswordPolicy.violationFor(
                settings.getPassword()
        ).orElse(null);

        if (violation == Violation.REQUIRED) {
            throw new BootstrapConfigurationException(
                    passwordProperty,
                    "é obrigatória e não pode estar vazia"
            );
        }
        if (violation == Violation.TOO_SHORT) {
            throw new BootstrapConfigurationException(
                    passwordProperty,
                    "deve possuir no mínimo "
                            + PasswordPolicy.MINIMUM_LENGTH
                            + " caracteres"
            );
        }
        if (violation == Violation.TOO_LONG) {
            throw new BootstrapConfigurationException(
                    passwordProperty,
                    "deve possuir no máximo "
                            + PasswordPolicy.MAXIMUM_LENGTH
                            + " caracteres e "
                            + PasswordPolicy.MAXIMUM_UTF8_BYTES
                            + " bytes em UTF-8"
            );
        }
    }

    private void requireProperty(String property, String value) {
        if (value == null || value.isBlank()) {
            throw new BootstrapConfigurationException(
                    property,
                    "é obrigatória e não pode estar vazia"
            );
        }
    }

    private FailureDiagnostic diagnoseFailure(
            String environment,
            BootstrapStage stage,
            RuntimeException exception
    ) {
        String category = switch (stage) {
            case USER_COUNT -> isConnectionFailure(exception)
                    ? "conexão"
                    : "consulta";
            case CONFIGURATION -> "configuração";
            case PERSISTENCE -> "persistência";
        };

        Throwable rootCause = rootCause(exception);
        SQLException sqlException = findSqlException(exception);
        String sqlMetadata = sqlException == null
                ? ""
                : "; SQLState=" + safeSqlState(sqlException.getSQLState())
                        + "; códigoFornecedor=" + sqlException.getErrorCode();

        String message = "Falha no bootstrap do ambiente '"
                + environment
                + "'; etapa=" + stage.description()
                + "; categoria=" + category
                + "; tipo=" + exception.getClass().getSimpleName()
                + "; causa-raiz=" + rootCause.getClass().getSimpleName()
                + sqlMetadata;
        return new FailureDiagnostic(message);
    }

    private boolean isConnectionFailure(Throwable failure) {
        for (Throwable current : causeChain(failure)) {
            if (current instanceof CannotGetJdbcConnectionException
                    || current instanceof ConnectException
                    || current instanceof SocketException
                    || current instanceof SocketTimeoutException
                    || current instanceof UnknownHostException
                    || current instanceof SQLRecoverableException
                    || current instanceof SQLTransientConnectionException
                    || current instanceof SQLNonTransientConnectionException) {
                return true;
            }
            if (current instanceof SQLException sqlException
                    && sqlException.getSQLState() != null
                    && sqlException.getSQLState().startsWith("08")) {
                return true;
            }
        }
        return false;
    }

    private Throwable rootCause(Throwable failure) {
        Throwable root = failure;
        for (Throwable current : causeChain(failure)) {
            root = current;
        }
        return root;
    }

    private SQLException findSqlException(Throwable failure) {
        for (Throwable current : causeChain(failure)) {
            if (current instanceof SQLException sqlException) {
                return sqlException;
            }
        }
        return null;
    }

    private List<Throwable> causeChain(Throwable failure) {
        List<Throwable> chain = new ArrayList<>();
        Set<Throwable> seen = Collections.newSetFromMap(
                new IdentityHashMap<>()
        );
        Throwable current = failure;
        while (current != null && seen.add(current)) {
            chain.add(current);
            current = current.getCause();
        }
        return chain;
    }

    private String safeSqlState(String sqlState) {
        if (sqlState == null || !sqlState.matches("[A-Za-z0-9_-]{1,10}")) {
            return "indisponível";
        }
        return sqlState;
    }

    private enum BootstrapStage {
        USER_COUNT("consulta de usuários"),
        CONFIGURATION("validação de configuração"),
        PERSISTENCE("persistência do administrador");

        private final String description;

        BootstrapStage(String description) {
            this.description = description;
        }

        private String description() {
            return description;
        }
    }

    private record FailureDiagnostic(String message) {
    }

    private static final class BootstrapConfigurationException
            extends IllegalStateException {

        private final String property;
        private final String reason;

        private BootstrapConfigurationException(
                String property,
                String reason
        ) {
            super(property + ": " + reason);
            this.property = property;
            this.reason = reason;
        }

        private String property() {
            return property;
        }

        private String reason() {
            return reason;
        }

    }
}
