package br.com.integrationhub.exception;

import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;

import java.sql.SQLException;
import java.sql.SQLRecoverableException;
import java.sql.SQLTransientConnectionException;

public final class DatabaseErrorClassifier {

    private DatabaseErrorClassifier() {
    }

    public static boolean isUnavailable(DataAccessException exception) {
        Throwable current = exception;
        while (current != null) {
            if (current instanceof CannotGetJdbcConnectionException
                    || current instanceof SQLRecoverableException
                    || current instanceof SQLTransientConnectionException) {
                return true;
            }
            if (current instanceof SQLException sqlException
                    && sqlException.getSQLState() != null
                    && sqlException.getSQLState().startsWith("08")) {
                return true;
            }
            current = current.getCause();
        }
        return false;
    }
}
