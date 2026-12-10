package br.com.integrationhub.user.model;

import java.time.LocalDateTime;

public record User(

        Long id,
        String username,
        String name,
        String email,
        String password,
        String status,
        String type,
        String passwordChangeRequired,
        LocalDateTime createdAt,
        LocalDateTime updatedAt

) {

    @Override
    public String toString() {
        return "User[id=" + id
                + ", username=" + username
                + ", name=" + name
                + ", email=" + email
                + ", password=[REDACTED]"
                + ", status=" + status
                + ", type=" + type
                + ", passwordChangeRequired=" + passwordChangeRequired
                + ", createdAt=" + createdAt
                + ", updatedAt=" + updatedAt + "]";
    }
}
