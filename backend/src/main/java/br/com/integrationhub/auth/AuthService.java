package br.com.integrationhub.auth;

import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessAuthenticationException;
import br.com.integrationhub.exception.ResourceNotFoundException;
import br.com.integrationhub.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import br.com.integrationhub.user.model.User;
import br.com.integrationhub.user.service.UserService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthService {

    private final JwtService jwtService;
    private final UserService userService;
    private final long expirationMinutes;
    private final PasswordEncoder passwordEncoder;
    private final String dummyPasswordHash;

    @Autowired
    public AuthService(
            JwtService jwtService,
            UserService userService,
            PasswordEncoder passwordEncoder,
            @Value("${integration-hub.security.jwt.expiration-minutes}") long expirationMinutes) {
        this.jwtService = jwtService;
        this.userService = userService;
        this.expirationMinutes = expirationMinutes;
        this.passwordEncoder = passwordEncoder;
        this.dummyPasswordHash = passwordEncoder.encode(
                "integration-hub-invalid-account-dummy-password");
    }

    public AuthService(
            JwtService jwtService,
            UserService userService,
            long expirationMinutes) {
        this(jwtService, userService, new BCryptPasswordEncoder(), expirationMinutes);
    }

    public LoginResponse login(LoginRequest request) {

        User user = userService.findByUsername(
                request.username())
                .orElseThrow(
                        () -> invalidCredentialsAfterDummyCheck(request.password()));

        boolean validPassword = userService.passwordMatches(
                request.password(),
                user);

        if (!"A".equals(user.status()) || !validPassword) {
            throw new BusinessAuthenticationException(
                    ApiErrorCode.INVALID_CREDENTIALS,
                    "Usuário ou senha inválidos");
        }

        String token = user.updatedAt() == null
                ? jwtService.generateToken(
                        user.username(), request.environment(), user.type())
                : jwtService.generateToken(
                        user.username(), request.environment(), user.type(),
                        user.updatedAt().toString());

        return new LoginResponse(
                token,
                "Bearer",
                expirationMinutes * 60,
                "S".equals(user.passwordChangeRequired()));
    }

    private BusinessAuthenticationException invalidCredentialsAfterDummyCheck(
            String submittedPassword) {
        passwordEncoder.matches(submittedPassword, dummyPasswordHash);
        return new BusinessAuthenticationException(
                ApiErrorCode.INVALID_CREDENTIALS,
                "Usuário ou senha inválidos");
    }

    public void changePassword(
            String username,
            String newPassword) {

        User user = userService.findByUsername(username)
                .orElseThrow(
                        () -> new ResourceNotFoundException(
                                "Usuário não encontrado."));

        userService.changePassword(
                user.id(),
                newPassword);
    }

    public AuthenticatedUserResponse getAuthenticatedUser(
            String username) {

        User user = userService.findByUsername(username)
                .orElseThrow(
                        () -> new ResourceNotFoundException(
                                "Usuário não encontrado."));

        return new AuthenticatedUserResponse(
                user.id(),
                user.username(),
                user.name(),
                user.email(),
                user.type());
    }
}
