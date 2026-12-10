package br.com.integrationhub.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.Jws;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import java.util.Set;

@Service
public class JwtService {

    private static final Set<String> ALLOWED_ROLES = Set.of("A", "C", "U");

    private final long expirationMinutes;
    private final SecretKey signingKey;

    public JwtService(
            @Value("${integration-hub.security.jwt.secret}")
            String secret,

            @Value("${integration-hub.security.jwt.expiration-minutes}")
            long expirationMinutes
    ) {
        this.expirationMinutes = expirationMinutes;
        this.signingKey = createSigningKey(secret);
    }

    public String generateToken(
            String username,
            String environment,
            String role
    ) {
        return generateToken(username, environment, role, "0");
    }

    public String generateToken(
            String username,
            String environment,
            String role,
            String authVersion
    ) {
        Instant now = Instant.now();

        return Jwts.builder()
                .subject(username)
                .claim("role", role)
                .claim("environment", environment)
                .claim("authVersion", authVersion)
                .issuedAt(Date.from(now))
                .expiration(
                        Date.from(
                                now.plus(
                                        expirationMinutes,
                                        ChronoUnit.MINUTES
                                )
                        )
                )
                .signWith(signingKey, Jwts.SIG.HS256)
                .compact();
    }

    public String getUsername(String token) {
        return getClaims(token)
                .getSubject();
    }

    public String getEnvironment(String token) {
        return getClaims(token)
                .get(
                        "environment",
                        String.class
                );
    }

    public String getRole(String token) {
        return getClaims(token)
                .get(
                        "role",
                        String.class
                );
    }

    public String getAuthVersion(String token) {
        return getClaims(token).get("authVersion", String.class);
    }

    public boolean isTokenValid(String token) {
        return validateToken(token) == TokenValidation.VALID;
    }

    public TokenValidation validateToken(String token) {
        try {
            Claims claims = getClaims(token);
            String role = claims.get("role", String.class);
            if (isBlank(claims.getSubject())
                    || !ALLOWED_ROLES.contains(role)
                    || isBlank(claims.get("environment", String.class))
                    || claims.getIssuedAt() == null
                    || claims.getExpiration() == null) {
                return TokenValidation.INVALID;
            }

            String authVersion = claims.get("authVersion", String.class);
            if (isBlank(authVersion)) {
                return TokenValidation.INVALID;
            }

            return TokenValidation.VALID;

        } catch (ExpiredJwtException exception) {
            return TokenValidation.EXPIRED;

        } catch (Exception exception) {
            return TokenValidation.INVALID;
        }
    }

    public enum TokenValidation {
        VALID,
        INVALID,
        EXPIRED
    }

    private Claims getClaims(String token) {
        Jws<Claims> signedClaims = Jwts.parser()
                .verifyWith(signingKey)
                .build()
                .parseSignedClaims(token);

        if (!Jwts.SIG.HS256.getId().equals(
                signedClaims.getHeader().getAlgorithm())) {
            throw new UnsupportedJwtException("Algoritmo JWT não permitido");
        }

        return signedClaims.getPayload();
    }

    private static SecretKey createSigningKey(String secret) {
        byte[] keyBytes =
                Decoders.BASE64.decode(secret);

        return Keys.hmacShaKeyFor(keyBytes);
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
