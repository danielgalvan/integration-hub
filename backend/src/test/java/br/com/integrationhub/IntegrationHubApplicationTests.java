package br.com.integrationhub;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.test.context.ActiveProfiles;

import static org.junit.jupiter.api.Assertions.assertThrows;

@ActiveProfiles("test")
@SpringBootTest
class IntegrationHubApplicationTests {

    @Autowired
    private UserDetailsService userDetailsService;

    @Test
    void contextLoads() {
    }

    @Test
    void naoCriaCredencialPadraoDeLogin() {
        assertThrows(
                UsernameNotFoundException.class,
                () -> userDetailsService.loadUserByUsername("user")
        );
    }

}
