package br.com.integrationhub.security;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.exception.ApiErrorResponseWriter;
import br.com.integrationhub.user.model.UserAuthorizationState;
import br.com.integrationhub.user.service.UserService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.http.HttpStatus;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.mock;
import static org.mockito.ArgumentMatchers.anyString;

class JwtAuthenticationFilterTest {

    private JwtService jwtService;
    private DataSourceProperties dataSourceProperties;
    private UserService userService;
    private ApiErrorResponseWriter errorResponseWriter;
    private JwtAuthenticationFilter filter;
    private HttpServletRequest request;
    private HttpServletResponse response;
    private FilterChain filterChain;

    @BeforeEach
    void setUp() {
        jwtService = Mockito.mock(JwtService.class);
        dataSourceProperties = Mockito.mock(DataSourceProperties.class);
        userService = Mockito.mock(UserService.class);
        errorResponseWriter = Mockito.mock(ApiErrorResponseWriter.class);
        filter = new JwtAuthenticationFilter(
                jwtService,
                dataSourceProperties,
                userService,
                errorResponseWriter);
        request = Mockito.mock(HttpServletRequest.class);
        response = Mockito.mock(HttpServletResponse.class);
        filterChain = Mockito.mock(FilterChain.class);
        SecurityContextHolder.clearContext();
        EnvironmentContext.clear();
    }

    @AfterEach
    void tearDown() {
        SecurityContextHolder.clearContext();
        EnvironmentContext.clear();
    }

    @Test
    void deveSeguirSemAutenticacaoQuandoHeaderNaoExiste()
            throws Exception {

        filter.doFilter(request, response, filterChain);

        assertNull(
                SecurityContextHolder.getContext()
                        .getAuthentication()
        );

        verify(filterChain)
                .doFilter(request, response);
    }

    @Test
    void deveAutenticarTokenValidoComoAdministrador()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-valido");

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("admin");

        when(jwtService.getRole("token-valido"))
                .thenReturn("A");

        mockConfiguredEnvironment();

        filter.doFilter(request, response, filterChain);

        var authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        assertEquals(
                "admin",
                authentication.getPrincipal()
        );

        assertEquals(
                "ROLE_ADMIN",
                authentication.getAuthorities()
                        .iterator()
                        .next()
                        .getAuthority()
        );

        verify(filterChain)
                .doFilter(request, response);
    }

    @Test
    void deveAutenticarTokenValidoComoCriador()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-valido");

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("criador");

        when(jwtService.getRole("token-valido"))
                .thenReturn("C");
        when(userService.findAuthorizationStateByUsername("criador"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "C", "N", null)));

        mockConfiguredEnvironment();

        filter.doFilter(request, response, filterChain);

        var authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        assertEquals(
                "criador",
                authentication.getPrincipal()
        );

        assertEquals(
                "ROLE_CREATOR",
                authentication.getAuthorities()
                        .iterator()
                        .next()
                        .getAuthority()
        );

        verify(filterChain)
                .doFilter(request, response);
    }

    @Test
    void deveAutenticarTokenValidoComoConsumidor()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-valido");

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("consumidor");

        when(jwtService.getRole("token-valido"))
                .thenReturn("U");
        when(userService.findAuthorizationStateByUsername("consumidor"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "U", "N", null)));

        mockConfiguredEnvironment();

        filter.doFilter(request, response, filterChain);

        var authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        assertEquals(
                "consumidor",
                authentication.getPrincipal()
        );

        assertEquals(
                "ROLE_CONSUMER",
                authentication.getAuthorities()
                        .iterator()
                        .next()
                        .getAuthority()
        );

        verify(filterChain)
                .doFilter(request, response);
    }

    @Test
    void naoDeveAutenticarTokenInvalido()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-invalido");

        when(jwtService.validateToken("token-invalido"))
                .thenReturn(JwtService.TokenValidation.INVALID);

        filter.doFilter(request, response, filterChain);

        assertNull(
                SecurityContextHolder.getContext()
                        .getAuthentication()
        );

        verify(filterChain)
                .doFilter(request, response);
    }

    @Test
    void deveIgnorarHeaderAuthorizationMalformado()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Basic credencial");

        filter.doFilter(request, response, filterChain);

        assertNull(
                SecurityContextHolder.getContext()
                        .getAuthentication()
        );

        verify(filterChain)
                .doFilter(request, response);
    }

    @Test
    void deveTratarTipoUsuarioInvalidoComoTokenInvalido()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-valido");

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("usuario");

        when(jwtService.getRole("token-valido"))
                .thenReturn("X");

        mockConfiguredEnvironment();

        filter.doFilter(request, response, filterChain);
        verify(request).setAttribute(
                JwtAuthenticationFilter.AUTH_ERROR_CODE_ATTRIBUTE,
                br.com.integrationhub.exception.ApiErrorCode.INVALID_TOKEN);
        verify(filterChain).doFilter(request, response);
    }

    @Test
    void deveRejeitarTokenDeUsuarioDesativado() throws Exception {
        setValidToken("admin", "A");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenReturn(Optional.of(new UserAuthorizationState("I", "A", "N", null)));

        filter.doFilter(request, response, filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(request).setAttribute(
                JwtAuthenticationFilter.AUTH_ERROR_CODE_ATTRIBUTE,
                br.com.integrationhub.exception.ApiErrorCode.INVALID_TOKEN);
        verify(filterChain).doFilter(request, response);
    }

    @Test
    void deveRejeitarTokenQuandoPerfilAtualFoiAlterado() throws Exception {
        setValidToken("admin", "A");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "U", "N", null)));

        filter.doFilter(request, response, filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(request).setAttribute(
                JwtAuthenticationFilter.AUTH_ERROR_CODE_ATTRIBUTE,
                br.com.integrationhub.exception.ApiErrorCode.INVALID_TOKEN);
    }

    @Test
    void deveBloquearOperacoesQuandoSenhaTemTrocaObrigatoria() throws Exception {
        setValidToken("admin", "A");
        when(request.getRequestURI()).thenReturn("/api/integrations");
        when(request.getContextPath()).thenReturn("");
        when(request.getMethod()).thenReturn("GET");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "A", "S", null)));

        filter.doFilter(request, response, filterChain);

        verify(errorResponseWriter).write(
                request,
                response,
                HttpStatus.FORBIDDEN,
                br.com.integrationhub.exception.ApiErrorCode.ACCESS_DENIED,
                "Acesso não autorizado.");
        Mockito.verifyNoInteractions(filterChain);
    }

    @Test
    void permiteConsultarUsuarioAtualParaConcluirTrocaObrigatoria() throws Exception {
        setValidToken("admin", "A");
        when(request.getRequestURI()).thenReturn("/api/auth/me");
        when(request.getContextPath()).thenReturn("");
        when(request.getMethod()).thenReturn("GET");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "A", "S", null)));

        filter.doFilter(request, response, filterChain);

        Mockito.verify(filterChain).doFilter(request, response);
        assertEquals("admin", SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal());
    }

    @Test
    void falhaFechadaCom503SeNaoPuderRevalidarUsuario() throws Exception {
        setValidToken("admin", "A");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenThrow(new DataAccessResourceFailureException("internal detail"));

        filter.doFilter(request, response, filterChain);

        verify(errorResponseWriter).write(
                request,
                response,
                HttpStatus.SERVICE_UNAVAILABLE,
                br.com.integrationhub.exception.ApiErrorCode.DATABASE_UNAVAILABLE,
                "O ambiente selecionado está temporariamente indisponível.");
        Mockito.verifyNoInteractions(filterChain);
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveRejeitarTokenQuandoVersaoAtualDoUsuarioMudou() throws Exception {
        setValidToken("admin", "A");
        when(jwtService.getAuthVersion("token-valido")).thenReturn("versao-antiga");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenReturn(Optional.of(new UserAuthorizationState(
                        "A", "A", "N", java.time.LocalDateTime.parse("2026-01-01T10:00:00"))));

        filter.doFilter(request, response, filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(request).setAttribute(
                JwtAuthenticationFilter.AUTH_ERROR_CODE_ATTRIBUTE,
                br.com.integrationhub.exception.ApiErrorCode.INVALID_TOKEN);
    }

    @Test
    void naoDeveAutenticarTokenDeAmbienteNaoConfigurado()
            throws Exception {

        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-valido");
        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);
        when(jwtService.getEnvironment("token-valido"))
                .thenReturn("inexistente");

        filter.doFilter(request, response, filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        assertNull(EnvironmentContext.get());
        verify(filterChain).doFilter(request, response);
    }

    private void mockConfiguredEnvironment() {
        when(jwtService.getEnvironment("token-valido"))
                .thenReturn("dev");
        when(jwtService.getAuthVersion("token-valido"))
                .thenReturn("0");
        when(dataSourceProperties.getConnection("dev"))
                .thenReturn(mock(DataSourceProperties.ConnectionProperties.class));
        when(userService.findAuthorizationStateByUsername(anyString()))
                .thenAnswer(invocation -> {
                    String username = invocation.getArgument(0);
                    String role = switch (username) {
                        case "criador" -> "C";
                        case "consumidor" -> "U";
                        default -> "A";
                    };
                    return Optional.of(new UserAuthorizationState("A", role, "N", null));
                });
    }

    private void setValidToken(String username, String role) {
        when(request.getHeader("Authorization"))
                .thenReturn("Bearer token-valido");
        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);
        when(jwtService.getUsername("token-valido"))
                .thenReturn(username);
        when(jwtService.getRole("token-valido"))
                .thenReturn(role);
        mockConfiguredEnvironment();
        when(userService.findAuthorizationStateByUsername(username))
                .thenReturn(Optional.of(new UserAuthorizationState("A", role, "N", null)));
    }
}
