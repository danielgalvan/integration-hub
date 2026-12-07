
package br.com.integrationhub.integration.repository;

import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessValidationException;
import br.com.integrationhub.exception.ResourceNotFoundException;
import br.com.integrationhub.integration.model.Integration;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Repository
public class OracleIntegrationRepository implements IntegrationRepository {

    private final NamedParameterJdbcTemplate jdbcTemplate;

    public OracleIntegrationRepository(
            NamedParameterJdbcTemplate jdbcTemplate) {

        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<Integration> findAll() {

        String sql = """
                select
                    id,
                    name,
                    description,
                    base_path,
                    active,
                    auth_type,
                    api_key_hash,
                    api_key_created_at,
                    legacy_api_key_active,
                    created_by,
                    created_at,
                    updated_by,
                    updated_at
                from ih_integration
                order by id
                """;

        return jdbcTemplate.query(
                sql,
                Map.of(),
                (rs, rowNum) -> mapRow(rs));
    }

    @Override
    public Optional<Integration> findById(Long id) {

        String sql = """
                select
                    id,
                    name,
                    description,
                    base_path,
                    active,
                    auth_type,
                    api_key_hash,
                    api_key_created_at,
                    legacy_api_key_active,
                    created_by,
                    created_at,
                    updated_by,
                    updated_at
                from ih_integration
                where id = :id
                """;

        List<Integration> results = jdbcTemplate.query(
                sql,
                Map.of("id", id),
                (rs, rowNum) -> mapRow(rs));

        return results.stream().findFirst();
    }

    @Override
    public Optional<Integration> findBestMatchByRequestPath(
            String requestPath) {

        String sql = """
                select
                    id,
                    name,
                    description,
                    base_path,
                    active,
                    auth_type,
                    api_key_hash,
                    api_key_created_at,
                    legacy_api_key_active,
                    created_by,
                    created_at,
                    updated_by,
                    updated_at
                from ih_integration
                where active = 'S'
                  and (
                        :requestPath = base_path
                        or substr(
                            :requestPath,
                            1,
                            length(base_path) + 1
                        ) = base_path || '/'
                  )
                order by length(base_path) desc
                fetch first 1 row only
                """;

        List<Integration> results = jdbcTemplate.query(
                sql,
                Map.of("requestPath", requestPath),
                (rs, rowNum) -> mapRow(rs));

        return results.stream().findFirst();
    }

    @Override
    public Integration save(
            Integration integration) {

        Long id = jdbcTemplate.queryForObject(
                "select ih_integration_seq.nextval from dual",
                Map.of(),
                Long.class);

        String sql = """
                insert into ih_integration (
                    id,
                    name,
                    description,
                    base_path,
                    active,
                    auth_type,
                    legacy_api_key_active,
                    created_by
                ) values (
                    :id,
                    :name,
                    :description,
                    :basePath,
                    :active,
                    :authType,
                    :legacyApiKeyActive,
                    :createdBy
                )
                """;

        MapSqlParameterSource params = new MapSqlParameterSource()
                .addValue(
                        "id",
                        id)
                .addValue(
                        "name",
                        integration.getName())
                .addValue(
                        "description",
                        integration.getDescription())
                .addValue(
                        "basePath",
                        integration.getBasePath())
                .addValue(
                        "active",
                        integration.getActive() == null
                                ? "S"
                                : integration.getActive())
                .addValue(
                        "authType",
                        integration.getAuthType() == null
                                ? "NONE"
                                : integration.getAuthType())
                .addValue(
                        "legacyApiKeyActive",
                        "N")
                .addValue(
                        "createdBy",
                        integration.getCreatedBy() == null
                                ? "SYSTEM"
                                : integration.getCreatedBy());

        jdbcTemplate.update(
                sql,
                params);

        integration.setId(id);

        return findById(id)
                .orElse(integration);
    }

    @Override
    public Integration update(
            Long id,
            Integration integration) {

        String sql = """
                update ih_integration
                   set name = :name,
                       description = :description,
                       base_path = :basePath,
                       active = :active,
                       auth_type = :authType,
                       updated_by = :updatedBy,
                       updated_at = systimestamp
                 where id = :id
                """;

        MapSqlParameterSource params = new MapSqlParameterSource()
                .addValue(
                        "id",
                        id)
                .addValue(
                        "name",
                        integration.getName())
                .addValue(
                        "description",
                        integration.getDescription())
                .addValue(
                        "basePath",
                        integration.getBasePath())
                .addValue(
                        "active",
                        integration.getActive() == null
                                ? "S"
                                : integration.getActive())
                .addValue(
                        "authType",
                        integration.getAuthType() == null
                                ? "NONE"
                                : integration.getAuthType())
                .addValue(
                        "updatedBy",
                        integration.getUpdatedBy() == null
                                ? "SYSTEM"
                                : integration.getUpdatedBy());

        int rows = jdbcTemplate.update(
                sql,
                params);

        if (rows == 0) {
            throw new ResourceNotFoundException("Integração não encontrada.");
        }

        return findById(id)
                .orElseThrow();
    }

    @Override
    public Integration updateApiKey(
            Long id,
            String apiKeyHash,
            LocalDateTime apiKeyCreatedAt) {

        String sql = """
                update ih_integration
                   set api_key_hash = :apiKeyHash,
                       api_key_created_at = :apiKeyCreatedAt,
                       updated_at = systimestamp
                 where id = :id
                """;

        MapSqlParameterSource params = new MapSqlParameterSource()
                .addValue(
                        "id",
                        id)
                .addValue(
                        "apiKeyHash",
                        apiKeyHash)
                .addValue(
                        "apiKeyCreatedAt",
                        apiKeyCreatedAt);

        int rows = jdbcTemplate.update(
                sql,
                params);

        if (rows == 0) {
            throw new ResourceNotFoundException("Integração não encontrada.");
        }

        return findById(id)
                .orElseThrow();
    }

    @Override
    public Integration updateLegacyApiKeyActive(
            Long id,
            String legacyApiKeyActive) {

        if (!"S".equals(legacyApiKeyActive)
                && !"N".equals(legacyApiKeyActive)) {

            throw new BusinessValidationException(
                    ApiErrorCode.INVALID_REQUEST,
                    "legacyApiKeyActive deve ser S ou N");
        }

        String sql = """
                update ih_integration
                   set legacy_api_key_active = :legacyApiKeyActive,
                       updated_at = systimestamp
                 where id = :id
                """;

        MapSqlParameterSource params = new MapSqlParameterSource()
                .addValue(
                        "id",
                        id)
                .addValue(
                        "legacyApiKeyActive",
                        legacyApiKeyActive);

        int rows = jdbcTemplate.update(
                sql,
                params);

        if (rows == 0) {
            throw new ResourceNotFoundException("Integração não encontrada.");
        }

        return findById(id)
                .orElseThrow();
    }

    @Override
    public void deleteById(Long id) {

        String sql = """
                delete from ih_integration
                where id = :id
                """;

        int rows = jdbcTemplate.update(
                sql,
                Map.of("id", id));

        if (rows == 0) {
            throw new ResourceNotFoundException("Integração não encontrada.");
        }
    }

    private Integration mapRow(
            ResultSet rs) throws SQLException {

        Integration integration = new Integration();

        integration.setId(
                rs.getLong("id"));

        integration.setName(
                rs.getString("name"));

        integration.setDescription(
                rs.getString("description"));

        integration.setBasePath(
                rs.getString("base_path"));

        integration.setActive(
                rs.getString("active"));

        integration.setAuthType(
                rs.getString("auth_type"));

        integration.setApiKeyHash(
                rs.getString("api_key_hash"));

        Timestamp apiKeyCreatedAt = rs.getTimestamp(
                "api_key_created_at");

        if (apiKeyCreatedAt != null) {
            integration.setApiKeyCreatedAt(
                    apiKeyCreatedAt.toLocalDateTime());
        }

        integration.setLegacyApiKeyActive(
                rs.getString("legacy_api_key_active"));

        integration.setCreatedBy(
                rs.getString("created_by"));

        Timestamp createdAt = rs.getTimestamp("created_at");

        if (createdAt != null) {
            integration.setCreatedAt(
                    createdAt.toLocalDateTime());
        }

        integration.setUpdatedBy(
                rs.getString("updated_by"));

        Timestamp updatedAt = rs.getTimestamp("updated_at");

        if (updatedAt != null) {
            integration.setUpdatedAt(
                    updatedAt.toLocalDateTime());
        }

        return integration;
    }
}
