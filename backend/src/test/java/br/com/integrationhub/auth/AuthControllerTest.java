package br.com.integrationhub.auth;

import br.com.integrationhub.config.SecurityConfig;
import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessAuthenticationException;
import br.com.integrationhub.security.JwtService;
import br.com.integrationhub.user.model.UserAuthorizationState;
import br.com.integrationhub.user.service.UserService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AuthController.class)
@Import(SecurityConfig.class)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AuthService authService;

    @MockitoBean
    private JwtService jwtService;

    @MockitoBean
    private DataSourceProperties dataSourceProperties;

    @MockitoBean
    private UserService userService;

    @BeforeEach
    void setUp() {
        when(dataSourceProperties.getConnection("dev"))
                .thenReturn(
                        new DataSourceProperties.ConnectionProperties());
        when(jwtService.getEnvironment("token-valido"))
                .thenReturn("dev");
        when(jwtService.getAuthVersion("token-valido"))
                .thenReturn("0");
        when(userService.findAuthorizationStateByUsername("admin"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "A", "N", null)));
        when(userService.findAuthorizationStateByUsername("criador"))
                .thenReturn(Optional.of(new UserAuthorizationState("A", "C", "N", null)));
    }

    @Test
    void deveRealizarLoginSemTrocaObrigatoriaDeSenha()
            throws Exception {

        when(authService.login(any(LoginRequest.class)))
                .thenReturn(
                        new LoginResponse(
                                "token-jwt",
                                "Bearer",
                                3600,
                                false
                        )
                );

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "admin",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(status().isOk())
                .andExpect(
                        jsonPath("$.token")
                                .value("token-jwt")
                )
                .andExpect(
                        jsonPath("$.tokenType")
                                .value("Bearer")
                )
                .andExpect(
                        jsonPath("$.expiresIn")
                                .value(3600)
                )
                .andExpect(
                        jsonPath("$.passwordChangeRequired")
                                .value(false)
                );
    }

    @Test
    void deveInformarTrocaObrigatoriaDeSenha()
            throws Exception {

        when(authService.login(any(LoginRequest.class)))
                .thenReturn(
                        new LoginResponse(
                                "token-jwt",
                                "Bearer",
                                3600,
                                true
                        )
                );

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "admin",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(status().isOk())
                .andExpect(
                        jsonPath("$.passwordChangeRequired")
                                .value(true)
                );
    }

    @Test
    void deveRejeitarLoginSemUsername()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "password": "admin",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(
                        status().isBadRequest()
                );
    }

    @Test
    void deveRetornarErrosDeValidacaoSemValoresRejeitados() throws Exception {
        var result = mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content("""
                                        {
                                          "username": "",
                                          "password": "",
                                          "environment": ""
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(jsonPath("$.message").value(
                        "Existem dados inválidos na requisição."))
                .andExpect(jsonPath("$.fieldErrors.length()").value(3))
                .andReturn();

        String response = result.getResponse().getContentAsString();
        assertFalse(response.contains("\"value\""));
    }

    @Test
    void deveRetornarJsonPadronizadoParaCorpoMalformado() throws Exception {
        var result = mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content("{\"username\":\"admin\",\"password\":\"nao-vazar\",")
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("INVALID_JSON"))
                .andExpect(jsonPath("$.message").value(
                        "O corpo da requisição contém um JSON inválido."))
                .andExpect(jsonPath("$.fieldErrors").doesNotExist())
                .andReturn();

        assertFalse(result.getResponse().getContentAsString().contains("nao-vazar"));
    }

    @Test
    void deveInformarCampoComTipoIncompativelSemDevolverValor() throws Exception {
        var result = mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content("""
                                        {
                                          "username": {"segredo": "nao-vazar"},
                                          "password": "senha",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("INVALID_REQUEST"))
                .andExpect(jsonPath("$.fieldErrors[0].field").value("username"))
                .andExpect(jsonPath("$.fieldErrors[0].message").value(
                        "O valor informado possui tipo ou formato inválido."))
                .andReturn();

        assertFalse(result.getResponse().getContentAsString().contains("nao-vazar"));
    }

    @Test
    void devePadronizarTipoDeConteudoNaoSuportado() throws Exception {
        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(MediaType.TEXT_PLAIN)
                                .content("texto simples")
                )
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(jsonPath("$.status").value(415))
                .andExpect(jsonPath("$.code").value("UNSUPPORTED_MEDIA_TYPE"));
    }

    @Test
    void devePadronizarMetodoHttpNaoPermitido() throws Exception {
        mockMvc.perform(get("/api/auth/login"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.status").value(405))
                .andExpect(jsonPath("$.code").value("METHOD_NOT_ALLOWED"));
    }

    @Test
    void deveRejeitarLoginSemPassword()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(
                        status().isBadRequest()
                );
    }

    @Test
    void deveRejeitarLoginSemEnvironment()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "admin"
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(
                        jsonPath("$.message")
                                .value("Existem dados inválidos na requisição.")
                )
                .andExpect(
                        jsonPath("$.fieldErrors[0].message")
                                .value("Ambiente é obrigatório")
                );
    }

    @Test
    void deveRejeitarLoginComEnvironmentEmBranco()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "admin",
                                          "environment": "   "
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(
                        jsonPath("$.message")
                                .value("Existem dados inválidos na requisição.")
                )
                .andExpect(
                        jsonPath("$.fieldErrors[0].message")
                                .value("Ambiente é obrigatório")
                );
    }

    @Test
    void deveRejeitarLoginComUsernameEmBranco()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "   ",
                                          "password": "admin",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(
                        jsonPath("$.message")
                                .value("Existem dados inválidos na requisição.")
                )
                .andExpect(
                        jsonPath("$.fieldErrors[0].message")
                                .value("Usuário é obrigatório")
                );
    }

    @Test
    void deveRejeitarLoginComPasswordEmBranco()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "   ",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(
                        jsonPath("$.message")
                                .value("Existem dados inválidos na requisição.")
                )
                .andExpect(
                        jsonPath("$.fieldErrors[0].message")
                                .value("Senha é obrigatória")
                );
    }

    @Test
    void deveRetornarUnauthorizedParaCredenciaisInvalidas()
            throws Exception {

        when(authService.login(any(LoginRequest.class)))
                .thenThrow(
                        new BusinessAuthenticationException(
                                ApiErrorCode.INVALID_CREDENTIALS,
                                "Usuário ou senha inválidos"
                        )
                );

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "errada",
                                          "environment": "dev"
                                        }
                                        """)
                )
                .andExpect(
                        status().isUnauthorized()
                );
    }

    @Test
    void deveRejeitarLoginComAmbienteNaoConfigurado()
            throws Exception {

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content("""
                                        {
                                          "username": "admin",
                                          "password": "admin",
                                          "environment": "inexistente"
                                        }
                                        """)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message")
                        .value("Ambiente inválido"));
    }

    @Test
    void deveRetornarDadosDoUsuarioAutenticado()
            throws Exception {

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("criador");

        when(jwtService.getRole("token-valido"))
                .thenReturn("C");

        when(authService.getAuthenticatedUser("criador"))
                .thenReturn(new AuthenticatedUserResponse(
                        1L,
                        "criador",
                        "Criador Teste",
                        "criador@example.com",
                        "C"
                ));

        mockMvc.perform(
                        get("/api/auth/me")
                                .header(
                                        "Authorization",
                                        "Bearer token-valido"
                                )
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.username").value("criador"))
                .andExpect(jsonPath("$.name").value("Criador Teste"))
                .andExpect(jsonPath("$.email").value("criador@example.com"))
                .andExpect(jsonPath("$.role").value("C"));

        verify(authService).getAuthenticatedUser("criador");
    }

    @Test
    void deveRejeitarConsultaDoUsuarioAtualSemToken()
            throws Exception {

        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void deveAlterarSenha()
            throws Exception {

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("admin");

        when(jwtService.getRole("token-valido"))
                .thenReturn("A");

        mockMvc.perform(
                        put("/api/auth/password")
                                .header(
                                        "Authorization",
                                        "Bearer token-valido"
                                )
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "newPassword": "nova-senha-segura-2026"
                                        }
                                        """)
                )
                .andExpect(
                        status().isNoContent()
                );

        verify(authService)
                .changePassword(
                        "admin",
                        "nova-senha-segura-2026"
                );
    }

    @Test
    void deveRejeitarTrocaDeSenhaSemToken()
            throws Exception {

        mockMvc.perform(
                        put("/api/auth/password")
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "newPassword": "nova-senha-segura-2026"
                                        }
                                        """)
                )
                .andExpect(
                        status().isUnauthorized()
                );
    }

    @Test
    void deveRejeitarNovaSenhaEmBranco()
            throws Exception {

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("admin");

        when(jwtService.getRole("token-valido"))
                .thenReturn("A");

        mockMvc.perform(
                        put("/api/auth/password")
                                .header(
                                        "Authorization",
                                        "Bearer token-valido"
                                )
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "newPassword": "   "
                                        }
                                        """)
                )
                .andExpect(
                        status().isBadRequest()
                );
    }

    @Test
    void deveRejeitarNovaSenhaComMenosDeQuinzeCaracteres()
            throws Exception {

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("admin");

        when(jwtService.getRole("token-valido"))
                .thenReturn("A");

        mockMvc.perform(
                        put("/api/auth/password")
                                .header(
                                        "Authorization",
                                        "Bearer token-valido"
                                )
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "newPassword": "12345"
                                        }
                                        """)
                )
                .andExpect(
                        status().isBadRequest()
                );
    }

    @Test
    void deveAceitarNovaSenhaNoLimiteMinimoDaPolitica()
            throws Exception {

        when(jwtService.validateToken("token-valido"))
                .thenReturn(JwtService.TokenValidation.VALID);

        when(jwtService.getUsername("token-valido"))
                .thenReturn("admin");

        when(jwtService.getRole("token-valido"))
                .thenReturn("A");

        mockMvc.perform(
                        put("/api/auth/password")
                                .header(
                                        "Authorization",
                                        "Bearer token-valido"
                                )
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content("""
                                        {
                                          "newPassword": "123456789012345"
                                        }
                                        """)
                )
                .andExpect(status().isNoContent());

        verify(authService).changePassword("admin", "123456789012345");
    }
}
