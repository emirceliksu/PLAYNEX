COMPOSE ?= docker compose

.PHONY: restore-drill readme-images new-game bootstrap up down nuke logs ps sh-web sh-api lint typecheck test fmt check-rust wasm tokens brand storybook-build screenshots voices migrate

.env:
	cp infrastructure/development.env .env

# First run on a clean machine: builds images, installs JS deps and resolves Cargo lockfile.
bootstrap: .env
	$(COMPOSE) build
	$(COMPOSE) run --rm deps
	$(COMPOSE) run --rm --no-deps api cargo fetch
	$(COMPOSE) run --rm --no-deps api sh tools/creator/build-wasm.sh

up: .env
	$(COMPOSE) up -d --build
	$(COMPOSE) ps

down:
	$(COMPOSE) down

# Removes named volumes too (node_modules, cargo target, databases).
nuke:
	$(COMPOSE) down -v --remove-orphans

logs:
	$(COMPOSE) logs -f --tail=100 $(S)

ps:
	$(COMPOSE) ps

sh-web:
	$(COMPOSE) exec web sh

sh-api:
	$(COMPOSE) exec api bash

lint:
	$(COMPOSE) exec web pnpm lint

typecheck:
	$(COMPOSE) exec web pnpm typecheck

test:
	$(COMPOSE) exec web pnpm test

fmt:
	$(COMPOSE) exec web pnpm format
	$(COMPOSE) exec api cargo fmt --all

check-rust:
	$(COMPOSE) exec api cargo fmt --all --check
	$(COMPOSE) exec api cargo clippy --workspace --all-targets -- -D warnings
	$(COMPOSE) exec api cargo check --workspace

# Browser build of the creator engine; the output is not committed.
wasm:
	$(COMPOSE) exec api sh tools/creator/build-wasm.sh

new-game:
	$(COMPOSE) exec web pnpm new-game $(SLUG)

tokens:
	$(COMPOSE) exec web pnpm --filter @playnex/design-tokens build

# Favicon, app icon and mail logo from the brand mark; the outputs are committed.
brand:
	$(COMPOSE) exec web pnpm --filter @playnex/design-tokens brand

storybook-build:
	$(COMPOSE) exec web pnpm --filter @playnex/ui build-storybook

screenshots:
	$(COMPOSE) --profile tools run --rm playwright

# Re-renders the Siper announcer lines from tools/voice/lines.json.
voices:
	$(COMPOSE) --profile tools run --rm --build voice

migrate:
	$(COMPOSE) exec api sqlx migrate run --source infrastructure/migrations

# Re-takes the pictures in README.md (docs/images) from the running app; the outputs are committed.
# The two Siper pictures come from the full Siper test, so run `make screenshots` first.
readme-images:
	$(COMPOSE) --profile tools run --rm playwright node_modules/.bin/playwright test readme-images
	cp docs/design/screenshots/siper-lobby-1440.png docs/images/siper-lobby.png
	cp docs/design/screenshots/siper-match-1440.png docs/images/siper-match.png

# Dumps the running database, restores it into a scratch database and compares row counts.
restore-drill:
	sh tools/backup/restore-drill.sh
