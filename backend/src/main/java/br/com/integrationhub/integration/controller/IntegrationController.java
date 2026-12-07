
package br.com.integrationhub.integration.controller;

import br.com.integrationhub.exception.ResourceNotFoundException;
import br.com.integrationhub.integration.model.ApiKeyResponse;
import br.com.integrationhub.integration.model.Integration;
import br.com.integrationhub.integration.service.IntegrationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/integrations")
public class IntegrationController {

    private final IntegrationService integrationService;

    public IntegrationController(
            IntegrationService integrationService) {

        this.integrationService = integrationService;
    }

    @GetMapping
    public List<Integration> findAll() {
        return integrationService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Integration> findById(
            @PathVariable("id") Long id) {

        return integrationService.findById(id)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Integração não encontrada."));
    }

    @PostMapping
    public ResponseEntity<Integration> save(
            @Valid @RequestBody Integration integration) {

        Integration saved = integrationService.save(integration);

        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Integration> update(
            @PathVariable("id") Long id,
            @Valid @RequestBody Integration integration) {

        Integration updated = integrationService.update(
                id,
                integration);

        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/api-key")
    public ResponseEntity<ApiKeyResponse> generateApiKey(
            @PathVariable("id") Long id) {

        ApiKeyResponse response = integrationService.generateApiKey(id);

        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}/legacy-api-key")
    public ResponseEntity<Integration> updateLegacyApiKeyActive(
            @PathVariable("id") Long id,
            @RequestBody Map<String, String> request) {

        String legacyApiKeyActive =
                request.get("legacyApiKeyActive");

        Integration updated =
                integrationService.updateLegacyApiKeyActive(
                        id,
                        legacyApiKeyActive);

        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable("id") Long id) {

        integrationService.delete(id);

        return ResponseEntity.noContent().build();
    }
}
