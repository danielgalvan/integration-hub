package br.com.integrationhub.setup;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.config.InitialSetupProperties;
import br.com.integrationhub.config.InitialSetupProperties.EffectiveSettings;
import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessAuthorizationException;
import br.com.integrationhub.exception.BusinessConflictException;
import br.com.integrationhub.exception.BusinessValidationException;
import br.com.integrationhub.user.service.UserService;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Service
public class InitialSetupService {

    private static final String SETUP_UNAVAILABLE_MESSAGE =
            "Configuração inicial não autorizada";

    private final UserService userService;
    private final DataSourceProperties dataSourceProperties;
    private final InitialSetupProperties setupProperties;

    public InitialSetupService(
            UserService userService,
            DataSourceProperties dataSourceProperties,
            InitialSetupProperties setupProperties
    ) {
        this.userService = userService;
        this.dataSourceProperties = dataSourceProperties;
        this.setupProperties = setupProperties;
    }

    public SetupStatusResponse status(String environment) {
        validateEnvironment(environment);
        EffectiveSettings settings = setupProperties.resolve(environment);
        if (!settings.isConfigured()) {
            return new SetupStatusResponse(false);
        }

        EnvironmentContext.set(environment);
        try {
            return new SetupStatusResponse(userService.count() == 0);
        } finally {
            EnvironmentContext.clear();
        }
    }

    public void createAdministrator(SetupAdminRequest request) {
        validateEnvironment(request.environment());
        EffectiveSettings settings = setupProperties.resolve(request.environment());
        if (!settings.isConfigured() || !tokenMatches(
                settings.getToken(),
                request.setupToken()
        )) {
            throw new BusinessAuthorizationException(
                    ApiErrorCode.SETUP_NOT_AUTHORIZED,
                    SETUP_UNAVAILABLE_MESSAGE
            );
        }

        EnvironmentContext.set(request.environment());
        try {
            boolean created = userService.createFirstAdministrator(
                    request.username(),
                    request.name(),
                    request.email(),
                    request.password(),
                    false
            );
            if (!created) {
                throw new BusinessConflictException(
                        ApiErrorCode.SETUP_ALREADY_COMPLETED,
                        "A configuração inicial já foi concluída"
                );
            }
        } finally {
            EnvironmentContext.clear();
        }
    }

    private void validateEnvironment(String environment) {
        if (dataSourceProperties.getConnection(environment) == null) {
            throw new BusinessValidationException(
                    ApiErrorCode.INVALID_ENVIRONMENT,
                    "Ambiente inválido"
            );
        }
    }

    private boolean tokenMatches(String configuredToken, String submittedToken) {
        if (submittedToken == null || submittedToken.isEmpty()) {
            return false;
        }
        return MessageDigest.isEqual(
                sha256(configuredToken),
                sha256(submittedToken)
        );
    }

    private byte[] sha256(String value) {
        try {
            return MessageDigest.getInstance("SHA-256")
                    .digest(value.getBytes(StandardCharsets.UTF_8));
        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException("Não foi possível validar a configuração inicial");
        }
    }
}
