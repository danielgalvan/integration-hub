package br.com.integrationhub.security;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.ApiErrorResponseWriter;
import br.com.integrationhub.user.model.UserAuthorizationState;
import br.com.integrationhub.user.service.UserService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

public class JwtAuthenticationFilter
        extends OncePerRequestFilter {

    private static final Logger logger =
            LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    public static final String AUTH_ERROR_CODE_ATTRIBUTE =
            "integrationHub.authenticationErrorCode";

    private final JwtService jwtService;
    private final DataSourceProperties dataSourceProperties;
    private final UserService userService;
    private final ApiErrorResponseWriter errorResponseWriter;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            DataSourceProperties dataSourceProperties,
            UserService userService,
            ApiErrorResponseWriter errorResponseWriter) {

        this.jwtService = jwtService;
        this.dataSourceProperties = dataSourceProperties;
        this.userService = userService;
        this.errorResponseWriter = errorResponseWriter;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        try {
            String authorizationHeader =
                    request.getHeader(
                            "Authorization"
                    );

            if (authorizationHeader == null
                    || !authorizationHeader
                    .startsWith("Bearer ")) {

                filterChain.doFilter(
                        request,
                        response
                );

                return;
            }

            String token =
                    authorizationHeader.substring(7);

            JwtService.TokenValidation tokenValidation =
                    jwtService.validateToken(token);

            if (tokenValidation != JwtService.TokenValidation.VALID) {
                request.setAttribute(
                        AUTH_ERROR_CODE_ATTRIBUTE,
                        tokenValidation == JwtService.TokenValidation.EXPIRED
                                ? ApiErrorCode.TOKEN_EXPIRED
                                : ApiErrorCode.INVALID_TOKEN
                );

                filterChain.doFilter(
                        request,
                        response
                );

                return;
            }

            String username =
                    jwtService.getUsername(token);

            String role =
                    jwtService.getRole(token);

            String environment =
                    jwtService.getEnvironment(token);

            /*
             * O ambiente armazenado no JWT precisa
             * continuar existindo na configuração.
             */
            if (dataSourceProperties
                    .getConnection(environment) == null) {

                request.setAttribute(
                        AUTH_ERROR_CODE_ATTRIBUTE,
                        ApiErrorCode.INVALID_TOKEN
                );

                filterChain.doFilter(
                        request,
                        response
                );

                return;
            }

            /*
             * Define o datasource que será utilizado
             * durante esta requisição.
             */
            EnvironmentContext.set(
                    environment
            );

            String authority;
            try {
                authority = mapAuthority(role);
            } catch (IllegalArgumentException exception) {
                request.setAttribute(
                        AUTH_ERROR_CODE_ATTRIBUTE,
                        ApiErrorCode.INVALID_TOKEN
                );
                filterChain.doFilter(request, response);
                return;
            }

            UserAuthorizationState currentState;
            try {
                currentState = userService
                        .findAuthorizationStateByUsername(username)
                        .orElse(null);
            } catch (DataAccessException exception) {
                SecurityContextHolder.clearContext();
                logger.warn("Não foi possível revalidar a sessão no ambiente configurado");
                errorResponseWriter.write(
                        request,
                        response,
                        HttpStatus.SERVICE_UNAVAILABLE,
                        ApiErrorCode.DATABASE_UNAVAILABLE,
                        "O ambiente selecionado está temporariamente indisponível."
                );
                return;
            }

            if (!isCurrentAuthorization(
                    currentState,
                    role,
                    jwtService.getAuthVersion(token))) {
                SecurityContextHolder.clearContext();
                request.setAttribute(
                        AUTH_ERROR_CODE_ATTRIBUTE,
                        ApiErrorCode.INVALID_TOKEN
                );
                filterChain.doFilter(request, response);
                return;
            }

            if (requiresPasswordChange(currentState)
                    && !isPasswordChangeRoute(request)) {
                SecurityContextHolder.clearContext();
                errorResponseWriter.write(
                        request,
                        response,
                        HttpStatus.FORBIDDEN,
                        ApiErrorCode.ACCESS_DENIED,
                        "Acesso não autorizado."
                );
                return;
            }

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            username,
                            null,
                            List.of(
                                    new SimpleGrantedAuthority(
                                            authority
                                    )
                            )
                    );

            SecurityContextHolder
                    .getContext()
                    .setAuthentication(
                            authentication
                    );

            filterChain.doFilter(
                    request,
                    response
            );

        } finally {

            /*
             * Como o servidor reutiliza threads,
             * o contexto precisa sempre ser removido
             * ao final da requisição.
             */
            EnvironmentContext.clear();
        }
    }

    private String mapAuthority(
            String role) {

        return switch (role) {
            case "A" -> "ROLE_ADMIN";
            case "C" -> "ROLE_CREATOR";
            case "U" -> "ROLE_CONSUMER";

            default ->
                    throw new IllegalArgumentException(
                            "Tipo de usuário inválido"
                    );
        };
    }

    private boolean isCurrentAuthorization(
            UserAuthorizationState state,
            String tokenRole,
            String tokenVersion) {
        if (state == null || !"A".equals(state.status())
                || !tokenRole.equals(state.type())) {
            return false;
        }
        return tokenVersion != null && tokenVersion.equals(state.version());
    }

    private boolean requiresPasswordChange(UserAuthorizationState state) {
        return "S".equals(state.passwordChangeRequired());
    }

    private boolean isPasswordChangeRoute(HttpServletRequest request) {
        String path = request.getRequestURI().substring(
                request.getContextPath().length());
        return ("GET".equals(request.getMethod())
                    && "/api/auth/me".equals(path))
                || ("PUT".equals(request.getMethod())
                    && "/api/auth/password".equals(path));
    }
}
