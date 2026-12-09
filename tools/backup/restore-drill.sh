#!/bin/sh
# Backup restore drill (PLAN.md section 15): dumps the running database, restores it into a
# scratch database and checks that every table has the same number of rows.
# Usage: sh tools/backup/restore-drill.sh   (needs `make up`; changes nothing in the live database)
set -eu

compose="${COMPOSE:-docker compose}"
user="${POSTGRES_USER:-playnex}"
db="${POSTGRES_DB:-playnex}"
scratch="${db}_restore_drill"
dump="/tmp/${db}_drill.dump"

psql_live() { $compose exec -T postgres psql -U "$user" -d "$db" -At "$@"; }
psql_scratch() { $compose exec -T postgres psql -U "$user" -d "$scratch" -At "$@"; }

cleanup() {
  $compose exec -T postgres psql -U "$user" -d postgres -qc "drop database if exists \"$scratch\"" >/dev/null 2>&1 || true
  $compose exec -T postgres rm -f "$dump" >/dev/null 2>&1 || true
}
trap cleanup EXIT

cleanup
echo "dump: $db"
$compose exec -T postgres pg_dump -U "$user" -d "$db" --format=custom --file="$dump"
$compose exec -T postgres psql -U "$user" -d postgres -qc "create database \"$scratch\""
echo "restore into: $scratch"
$compose exec -T postgres pg_restore -U "$user" -d "$scratch" --no-owner "$dump"

tables=$(psql_live -c "select tablename from pg_tables where schemaname = 'public' order by 1")
failed=0
for table in $tables; do
  live=$(psql_live -c "select count(*) from \"$table\"")
  restored=$(psql_scratch -c "select count(*) from \"$table\"")
  if [ "$live" = "$restored" ]; then
    echo "ok    $table ($live)"
  else
    echo "FAIL  $table live=$live restored=$restored"
    failed=1
  fi
done

[ "$failed" -eq 0 ] && echo "restore drill passed" || { echo "restore drill FAILED"; exit 1; }
