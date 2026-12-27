FROM node:24-alpine AS build-stage

WORKDIR /app
RUN corepack enable

# Fetch from the lockfile first, so that source changes do not invalidate the store
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm fetch

COPY . .
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --prefer-offline
RUN pnpm build

FROM nginx:stable-alpine AS production-stage

# Where nginx forwards /api requests to
ENV API_UPSTREAM=https://celeris-web-api.vercel.app

COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build-stage /app/apps/admin/dist /usr/share/nginx/html
EXPOSE 80
