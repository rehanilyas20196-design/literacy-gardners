# syntax=docker/dockerfile:1

# ==================================
# STAGE 1: BASE
# ==================================
FROM node:24-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ==================================
# STAGE 2: DEPENDENCIES
# ==================================
FROM base AS deps
RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json* ./
# Cache npm downloads across builds for much faster rebuilds
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit

# ==================================
# STAGE 3: BUILDER
# ==================================
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# The Express API origin is baked into next.config.mjs rewrites at build time.
# Inside a container "localhost" is the frontend itself, so it must point at the
# backend (host.docker.internal when the backend runs as a sibling container).
ARG API_ORIGIN=http://host.docker.internal:4000
ENV API_ORIGIN=$API_ORIGIN

# Cache Next.js build artifacts (.next/cache) to speed up subsequent builds
RUN --mount=type=cache,target=/app/.next/cache \
    npm run build

# ==================================
# STAGE 4: PRODUCTION
# ==================================
FROM base AS production

# Add tini for proper PID 1 signal handling (clean container shutdowns)
RUN apk add --no-cache tini

ENV NODE_ENV=production
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# Pre-create .next cache directory with proper permissions for image optimization
RUN mkdir -p .next && chown node:node .next

# Copy public assets and standalone build with non-root ownership
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:3001/ || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "server.js"]
