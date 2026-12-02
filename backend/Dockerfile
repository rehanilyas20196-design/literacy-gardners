
# ==================================
# STAGE 1: BUILDER
# ==================================

FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY server.js ./
COPY routes ./routes
COPY middleware ./middleware
COPY utils ./utils
COPY database ./database
COPY api ./api


# ==================================
# STAGE 2: PRODUCTION
# ==================================

FROM node:24-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Copy dependencies from builder
COPY --from=builder --chown=node:node /app/node_modules ./node_modules

# Copy application files with correct ownership
COPY --chown=node:node package.json ./
COPY --chown=node:node server.js ./
COPY --chown=node:node routes ./routes
COPY --chown=node:node middleware ./middleware
COPY --chown=node:node utils ./utils
COPY --chown=node:node database ./database
COPY --chown=node:node api ./api

# Run as non-root user
USER node

# Application port
EXPOSE 4000

# Container health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider "http://localhost:${PORT:-4000}/api/health" || exit 1

# Start application
CMD ["npm", "start"]
