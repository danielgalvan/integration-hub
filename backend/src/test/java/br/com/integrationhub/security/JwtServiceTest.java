package br.com.integrationhub.security;

import org.junit.jupiter.api.Test;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtServiceTest {

    private static final String SECRET = Base64.getEncoder()
            .encodeToString(
                    "01234567890123456789012345678901"
                            .getBytes(StandardCharsets.UTF_8)
            );

    @Test
    void deveGerarTokenValidoComUsernameAmbienteERole() {

        JwtService jwtService = new JwtService(SECRET, 60);

        String token = jwtService.generateToken(
                "admin",
                "dev",
                "A"
        );

        assertTrue(jwtService.isTokenValid(token));

        assertEquals(
                "admin",
                jwtService.getUsername(token)
        );

        assertEquals(
                "dev",
                jwtService.getEnvironment(token)
        );

        assertEquals(
                "A",
                jwtService.getRole(token)
        );
        assertEquals("0", jwtService.getAuthVersion(token));
    }

    @Test
    void deveGerarTokenComOutroAmbienteERole() {

        JwtService jwtService = new JwtService(SECRET, 60);

        String token = jwtService.generateToken(
                "criador",
                "homolog",
                "C"
        );

        assertEquals(
                "homolog",
                jwtService.getEnvironment(token)
        );

        assertEquals(
                "C",
                jwtService.getRole(token)
        );
    }

    @Test
    void deveGerarTokenParaConsumidor() {

        JwtService jwtService = new JwtService(SECRET, 60);

        String token = jwtService.generateToken(
                "consumidor",
                "prod",
                "U"
        );

        assertEquals(
                "U",
                jwtService.getRole(token)
        );
    }

    @Test
    void carregaVersaoDeAutorizacaoEmitidaNoToken() {
        JwtService jwtService = new JwtService(SECRET, 60);
        String token = jwtService.generateToken("admin", "dev", "A", "2026-12-10T10:00");

        assertEquals("2026-12-10T10:00", jwtService.getAuthVersion(token));
    }

    @Test
    void deveRejeitarTokenAdulterado() {

        JwtService jwtService = new JwtService(SECRET, 60);

        String token = jwtService.generateToken(
                "admin",
                "dev",
                "A"
        );

        assertFalse(
                jwtService.isTokenValid(
                        token + "alterado"
                )
        );
        assertEquals(JwtService.TokenValidation.INVALID,
                jwtService.validateToken(token + "alterado"));
    }

    @Test
    void deveIdentificarTokenExpiradoSeparadamenteDeTokenInvalido() {
        JwtService jwtService = new JwtService(SECRET, 0);
        String token = jwtService.generateToken("admin", "dev", "A");

        assertEquals(JwtService.TokenValidation.EXPIRED,
                jwtService.validateToken(token));
    }

    @Test
    void deveRejeitarTokenAssinadoComOutraChave() {

        JwtService issuer = new JwtService(
                SECRET,
                60
        );

        JwtService validator = new JwtService(
                Base64.getEncoder().encodeToString(
                        "abcdefghijklmnopqrstuvwxyzABCDEF"
                                .getBytes(StandardCharsets.UTF_8)
                ),
                60
        );

        assertFalse(
                validator.isTokenValid(
                        issuer.generateToken(
                                "admin",
                                "dev",
                                "A"
                        )
                )
        );
    }

    @Test
    void deveRejeitarTokenAssinadoSemClaimsObrigatorias() {
        JwtService jwtService = new JwtService(SECRET, 60);
        var key = Keys.hmacShaKeyFor(Base64.getDecoder().decode(SECRET));
        Instant now = Instant.now();
        String token = Jwts.builder()
                .subject("admin")
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(3600)))
                .signWith(key)
                .compact();

        assertEquals(JwtService.TokenValidation.INVALID,
                jwtService.validateToken(token));
    }

    @Test
    void deveRejeitarTokenSemVersaoDeAutorizacao() {
        JwtService jwtService = new JwtService(SECRET, 60);
        var key = Keys.hmacShaKeyFor(Base64.getDecoder().decode(SECRET));
        Instant now = Instant.now();
        String token = Jwts.builder()
                .subject("admin")
                .claim("role", "A")
                .claim("environment", "dev")
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(3600)))
                .signWith(key, Jwts.SIG.HS256)
                .compact();

        assertEquals(JwtService.TokenValidation.INVALID,
                jwtService.validateToken(token));
    }

    @Test
    void deveRejeitarTokenAssinadoComAlgoritmoHmacDiferente() {
        byte[] keyBytes = "0123456789012345678901234567890123456789012345678901234567890123"
                .getBytes(StandardCharsets.UTF_8);
        String secret = Base64.getEncoder().encodeToString(keyBytes);
        JwtService jwtService = new JwtService(secret, 60);
        var key = Keys.hmacShaKeyFor(keyBytes);
        Instant now = Instant.now();
        String token = Jwts.builder()
                .subject("admin")
                .claim("role", "A")
                .claim("environment", "dev")
                .claim("authVersion", "0")
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(3600)))
                .signWith(key, Jwts.SIG.HS512)
                .compact();

        assertEquals(JwtService.TokenValidation.INVALID,
                jwtService.validateToken(token));
    }

    @Test
    void deveRejeitarChaveJwtMenorQueDuzentosECinquentaESeisBits() {
        String shortKey = Base64.getEncoder().encodeToString(
                "curta".getBytes(StandardCharsets.UTF_8));

        org.junit.jupiter.api.Assertions.assertThrows(
                RuntimeException.class,
                () -> new JwtService(shortKey, 60));
    }

    @Test
    void deveRejeitarTokenExpirado() {

        JwtService jwtService = new JwtService(
                SECRET,
                -1
        );

        assertFalse(
                jwtService.isTokenValid(
                        jwtService.generateToken(
                                "admin",
                                "dev",
                                "A"
                        )
                )
        );
    }
}
