# syntax=docker/dockerfile:1

# The build output is plain static files, so this stage runs on the build
# host's own architecture; only the nginx stage below is linux/amd64.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
COPY packages/ui/package.json packages/ui/package.json
# HUSKY=0: git hooks are a developer-machine concern and there is no .git here.
RUN HUSKY=0 npm ci

COPY . .

# Baked into the bundle at build time. Never put secrets in VITE_* variables.
# VITE_BASE_PATH is the URL prefix. It must end with a slash.
ARG VITE_BASE_PATH=/
ARG VITE_API_BASE_URL=${VITE_BASE_PATH}api
ARG VITE_APP_ENV=production
ENV VITE_BASE_PATH=$VITE_BASE_PATH \
    VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_APP_ENV=$VITE_APP_ENV
RUN npm run typecheck

FROM nginxinc/nginx-unprivileged:1.28-alpine

COPY deploy/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
# The image entrypoint renders templates/*.template into conf.d/ with envsubst.
COPY deploy/nginx/default.conf.template /etc/nginx/templates/default.conf.template

# Each app's dist is copied here when that app exists, for example:
# COPY --from=build /app/apps/<name>/dist /usr/share/nginx/html

EXPOSE 8080
