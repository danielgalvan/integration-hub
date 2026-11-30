
package br.com.integrationhub.config;

import br.com.integrationhub.security.JwtAuthenticationFilter;
import br.com.integrationhub.security.JwtService;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtService jwtService;
    private final DataSourceProperties dataSourceProperties;

    public SecurityConfig(
            JwtService jwtService,
            DataSourceProperties dataSourceProperties) {

        this.jwtService = jwtService;
        this.dataSourceProperties = dataSourceProperties;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        JwtAuthenticationFilter jwtAuthenticationFilter =
                new JwtAuthenticationFilter(
                        jwtService,
                        dataSourceProperties
                );

        return http
                .csrf(csrf -> csrf.disable())

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .exceptionHandling(exception -> exception

                        .authenticationEntryPoint(
                                (request,
                                 response,
                                 authException) ->
                                        response.setStatus(
                                                HttpServletResponse
                                                        .SC_UNAUTHORIZED
                                        )
                        )

                        .accessDeniedHandler(
                                (request,
                                 response,
                                 accessDeniedException) ->
                                        response.setStatus(
                                                HttpServletResponse
                                                        .SC_FORBIDDEN
                                        )
                        )
                )

                .authorizeHttpRequests(authorize -> authorize

                        /*
                         * CORS / preflight.
                         */
                        .requestMatchers(
                                HttpMethod.OPTIONS,
                                "/**"
                        )
                        .permitAll()

                        /*
                         * Login público.
                         */
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/auth/login"
                        )
                        .permitAll()

                        /*
                         * Ambientes disponíveis.
                         *
                         * Necessário antes do login.
                         */
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/environments"
                        )
                        .permitAll()

                        /*
                         * Public first-installation setup. Only these two
                         * method/path combinations are exposed anonymously.
                         */
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/setup/status"
                        )
                        .permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/setup/admin"
                        )
                        .permitAll()

                        .requestMatchers("/api/setup/**")
                        .authenticated()

                        /*
                         * Usuário autenticado atual.
                         *
                         * Qualquer usuário autenticado.
                         */
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/auth/me"
                        )
                        .authenticated()

                        /*
                         * Troca de senha.
                         *
                         * Qualquer usuário autenticado.
                         */
                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/auth/password"
                        )
                        .authenticated()

                        /*
                         * Health público.
                         */
                        .requestMatchers(
                                "/api/health"
                        )
                        .permitAll()

                        /*
                         * Documentação.
                         */
                        .requestMatchers(
                                "/v3/api-docs/**",
                                "/swagger-ui/**",
                                "/swagger-ui.html"
                        )
                        .permitAll()

                        /*
                         * Usuários.
                         *
                         * Somente administrador.
                         */
                        .requestMatchers(
                                "/api/users/**"
                        )
                        .hasRole(
                                "ADMIN"
                        )

                        /*
                         * APIs administrativas.
                         *
                         * Somente administrador.
                         *
                         * Esta regra precisa permanecer
                         * antes da regra genérica
                         * /api/**.
                         */
                        .requestMatchers(
                                "/api/admin/**"
                        )
                        .hasRole(
                                "ADMIN"
                        )

                        /*
                         * Credenciais das integrações.
                         *
                         * ADMIN / CREATOR:
                         * acesso completo.
                         *
                         * CONSUMER:
                         * sem acesso.
                         *
                         * Esta regra precisa permanecer
                         * antes da regra genérica
                         * /api/integrations/**.
                         */
                        .requestMatchers(
                                "/api/integrations/*/credentials/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        /*
                         * Integrações.
                         *
                         * ADMIN / CREATOR:
                         * CRUD completo.
                         *
                         * CONSUMER:
                         * somente leitura.
                         */
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/integrations/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR",
                                "CONSUMER"
                        )

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/integrations/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/integrations/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/integrations/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        /*
                         * Endpoints administrativos.
                         *
                         * ADMIN / CREATOR:
                         * CRUD completo.
                         *
                         * CONSUMER:
                         * somente leitura.
                         */
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/endpoints/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR",
                                "CONSUMER"
                        )

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/endpoints/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/endpoints/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/endpoints/**"
                        )
                        .hasAnyRole(
                                "ADMIN",
                                "CREATOR"
                        )

                        /*
                         * Endpoints dinâmicos.
                         *
                         * A autenticação é definida
                         * pela própria integração.
                         *
                         * NONE:
                         * acesso sem autenticação.
                         *
                         * API_KEY:
                         * exige X-API-Key.
                         *
                         * A validação da API Key é feita
                         * no DynamicEndpointController.
                         */
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/**"
                        )
                        .permitAll()

                        /*
                         * Qualquer outra rota
                         * exige autenticação.
                         */
                        .anyRequest()
                        .authenticated()
                )

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                )

                .build();
    }
}
