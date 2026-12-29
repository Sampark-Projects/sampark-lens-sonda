# Sampark Lens. Build from the root of the repository. See deploy/README.md.
#   The website (documentation and demo report) is the default target.
#   The npm packages come from the target "packages".
FROM node:22-bookworm-slim AS source
WORKDIR /app
RUN npm install --global pnpm@11.20.0
COPY . .
RUN pnpm install --frozen-lockfile
ARG SITE_URL
ARG SUPPORT_EMAIL
ARG REPO_URL=https://github.com/Sampark-Projects/sampark-lens-sonda
RUN SITE_URL="$SITE_URL" SUPPORT_EMAIL="$SUPPORT_EMAIL" REPO_URL="$REPO_URL" node deploy/set-address.mjs
RUN pnpm --filter "./packages/*" run build

FROM source AS pack
RUN mkdir /out \
	&& (cd packages/sampark-unplugin-sourcemaps && pnpm pack --pack-destination /out) \
	&& (cd packages/sampark-lens && pnpm pack --pack-destination /out)

FROM scratch AS packages
COPY --from=pack /out /

FROM source AS docs
RUN pnpm run docs:build

FROM nginxinc/nginx-unprivileged:1.29-alpine AS site
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=docs /app/docs/.vitepress/dist /usr/share/nginx/html
COPY LICENSE.md THIRD_PARTY_NOTICES.md /usr/share/doc/sampark-lens/
EXPOSE 8080
