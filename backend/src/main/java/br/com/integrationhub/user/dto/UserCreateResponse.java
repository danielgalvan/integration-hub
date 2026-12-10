package br.com.integrationhub.user.dto;

public record UserCreateResponse(

        UserResponse user,
        String temporaryPassword

) {

    @Override
    public String toString() {
        return "UserCreateResponse[user=" + user
                + ", temporaryPassword=[REDACTED]]";
    }
}
