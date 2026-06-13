#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" >/dev/null 2>&1 && pwd)"
# Default to repo migrations directory when MIGRATIONS_DIR not provided
MIGRATIONS_DIR="${MIGRATIONS_DIR:-$SCRIPT_DIR/../migrations}"

if [ -z "${DB_HOST:-}" ] || [ -z "${DB_USER:-}" ] || [ -z "${DB_PASSWORD:-}" ] || [ -z "${DB_NAME:-}" ]; then
  echo "DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME are required."
  exit 1
fi

if [ ! -d "$MIGRATIONS_DIR" ]; then
  echo "Migrations directory not found: $MIGRATIONS_DIR"
  echo "Make sure MIGRATIONS_DIR points to a directory containing your .sql migration files."
  exit 1
fi

echo "Running migrations from: $MIGRATIONS_DIR"

  if [ -f "$MIGRATIONS_DIR/000_create_migrations_table.sql" ]; then
    mysql \
      -h "$DB_HOST" \
      -u "$DB_USER" \
      -p"$DB_PASSWORD" \
      "$DB_NAME" < "$MIGRATIONS_DIR/000_create_migrations_table.sql"
  else
    echo "Warning: 000_create_migrations_table.sql not found in $MIGRATIONS_DIR. Continuing..."
  fi

for file in "$MIGRATIONS_DIR"/*.sql; do
  filename="$(basename "$file")"

  if [ "$filename" = "000_create_migrations_table.sql" ]; then
    continue
  fi

  already_run=$(mysql \
    -h "$DB_HOST" \
    -u "$DB_USER" \
    -p"$DB_PASSWORD" \
    "$DB_NAME" \
    -N -B \
    -e "SELECT COUNT(*) FROM schema_migrations WHERE file_name = '$filename';")

  if [ "$already_run" = "1" ]; then
    echo "Skipping already executed migration: $filename"
    continue
  fi

  echo "Running migration: $filename"

  mysql \
    -h "$DB_HOST" \
    -u "$DB_USER" \
    -p"$DB_PASSWORD" \
    "$DB_NAME" < "$file"

  mysql \
    -h "$DB_HOST" \
    -u "$DB_USER" \
    -p"$DB_PASSWORD" \
    "$DB_NAME" \
    -e "INSERT INTO schema_migrations (file_name) VALUES ('$filename');"

  echo "Completed migration: $filename"
done

echo "All migrations completed."
