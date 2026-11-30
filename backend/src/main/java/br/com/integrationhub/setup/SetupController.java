package br.com.integrationhub.setup;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/setup")
public class SetupController {

    private final InitialSetupService setupService;

    public SetupController(InitialSetupService setupService) {
        this.setupService = setupService;
    }

    @GetMapping("/status")
    public SetupStatusResponse status(@RequestParam String environment) {
        return setupService.status(environment);
    }

    @PostMapping("/admin")
    public ResponseEntity<Void> createAdministrator(
            @Valid @RequestBody SetupAdminRequest request
    ) {
        setupService.createAdministrator(request);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
