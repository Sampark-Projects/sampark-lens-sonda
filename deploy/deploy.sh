#!/bin/sh
# Builds, starts and checks the Sampark Lens website with one command:   sh deploy/deploy.sh
set -eu
cd "$(dirname "$0")/.."
stop() { echo "ERROR: $*" >&2; exit 1; }
command -v docker >/dev/null || stop "Docker is not installed."
docker compose version >/dev/null 2>&1 || stop "The Docker Compose v2 plugin is not installed."
docker info >/dev/null 2>&1 || stop "Docker does not answer. Start it, or run this script with sudo."
compose() { docker compose -f deploy/docker-compose.yml "$@"; }

if [ ! -f deploy/.env ]; then
	echo "First start: two settings are needed. They are saved in deploy/.env."
	ask() { # name, question
		eval "value=\${$1:-}"
		if [ -z "$value" ]; then
			[ -t 0 ] || stop "Set $1 first, for example: SITE_URL=https://lens.example.com SUPPORT_EMAIL=help@example.com sh deploy/deploy.sh"
			printf '%s: ' "$2"; read -r value
		fi
	}
	ask SITE_URL "Website address, for example https://lens.example.com"; site=${value%/}
	ask SUPPORT_EMAIL "Support email address"; email=$value
	echo "$site" | grep -qE '^https?://[A-Za-z0-9.:-]+(/[A-Za-z0-9._/-]*)?$' || stop "The website address must start with https:// or http://"
	echo "$email" | grep -qE '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+$' || stop "This is not an email address: $email"
	sed -e "s|^SITE_URL=.*|SITE_URL=$site|" -e "s|^SUPPORT_EMAIL=.*|SUPPORT_EMAIL=$email|" \
		-e "s|^PORT=.*|PORT=${PORT:-8080}|" -e "s|^BIND=.*|BIND=${BIND:-127.0.0.1}|" deploy/.env.example > deploy/.env
fi

echo "Building and starting. The first time takes a few minutes."
compose up -d --build --wait
address=$(compose port site 8080)
sh deploy/check.sh "http://$(echo "$address" | sed 's/^0\.0\.0\.0/127.0.0.1/')"
echo
echo "Sampark Lens is running on $address of this server."
echo "Next: set up HTTPS, see step 5 in deploy/README.md."
