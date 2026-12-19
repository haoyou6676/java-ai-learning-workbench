#!/bin/sh
set -eu

# Run with the compose.yaml from the downloaded Docker exercise.
compose_file=${1:?usage: sh verify-docker-project.sh path/to/compose.yaml}
scratch=$(mktemp -d)
project="study-check-$(basename "$scratch" | tr '[:upper:]' '[:lower:]' | tr -cd 'a-z0-9')"
compose() { docker compose -f "$compose_file" -p "$project" "$@"; }
cleanup() {
  compose down -v >/dev/null 2>&1 || :
  rmdir "$scratch"
}
trap cleanup EXIT

compose up -d --wait --wait-timeout 30
first=$(compose ps -q web)
test -n "$first"
test "$(compose exec -T web wget -qO- http://127.0.0.1:8080/)" = seed
compose exec -T web sh -ec 'echo saved > /www/index.html'
compose down
compose up -d --wait --wait-timeout 30
second=$(compose ps -q web)
test -n "$second"
test "$second" != "$first"
test "$(compose exec -T web wget -qO- http://127.0.0.1:8080/)" = saved
printf '%s\n' 'Docker project: initial page, health checks, new container, and persisted page passed.'
