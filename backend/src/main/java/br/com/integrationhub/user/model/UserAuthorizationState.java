package br.com.integrationhub.user.model;

import java.time.LocalDateTime;

/** Minimal current account state used to revalidate a JWT on each request. */
public record UserAuthorizationState(
        String status,
        String type,
        String passwordChangeRequired,
        LocalDateTime updatedAt
) {

    public String version() {
        return updatedAt == null ? "0" : updatedAt.toString();
    }
}
