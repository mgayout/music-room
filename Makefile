.PHONY: up down restart logs ps clean build

up:
	docker compose up -d

build:
	docker compose up --build

down:
	docker compose down

restart:
	docker compose down
	docker compose up -d

logs:
	docker compose logs -f

ps:
	docker compose ps

clean:
	docker compose down -v