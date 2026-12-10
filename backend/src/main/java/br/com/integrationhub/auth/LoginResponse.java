package br.com.integrationhub.auth;

public record LoginResponse(

        String token,
        String tokenType,
        long expiresIn,
        boolean passwordChangeRequired

) {

    @Override
    public String toString() {
        return "LoginResponse[token=[REDACTED], tokenType=" + tokenType
                + ", expiresIn=" + expiresIn
                + ", passwordChangeRequired=" + passwordChangeRequired + "]";
    }
}
