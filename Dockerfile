# syntax=docker/dockerfile:1.7
#
# Statični sajt iza nginx-a. Gradi se u CI-ju i ide na GHCR, a server ga samo povlači.
# Lokalna provera: docker build -t cloudsheep . && docker run --rm -p 3000:3000 cloudsheep

FROM node:24-alpine AS build
RUN corepack enable
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .
RUN pnpm build
# Kompresija jednom u build-u, umesto na svaki zahtev (nginx: gzip_static).
RUN find out -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.txt' \
  -o -name '*.xml' -o -name '*.svg' -o -name '*.webmanifest' \) -exec gzip -9 -k {} +

FROM nginxinc/nginx-unprivileged:1-alpine
COPY infra/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
