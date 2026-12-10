package br.com.integrationhub.user.dto;

public record UserResetPasswordResponse(

        String temporaryPassword

) {

    @Override
    public String toString() {
        return "UserResetPasswordResponse[temporaryPassword=[REDACTED]]";
    }
}
