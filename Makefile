.PHONY: build up down restart logs ps mobile mobile-logs

build:
	docker compose up --build -d

up:
	docker compose up -d

down:
	docker compose down

restart:
	docker compose restart

logs:
	docker compose logs -f

ps:
	docker compose ps

mobile:
	docker compose up -d mobile
	docker compose logs -f mobile

mobile-logs:
	docker compose logs -f mobile