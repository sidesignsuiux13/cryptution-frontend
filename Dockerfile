# syntax=docker/dockerfile:1

# ─────────────────────────────────────────────────────────────────────────────
# CRYPTUTION Frontend - Multi-stage Dockerfile (no nginx)
# Targets linux/amd64 EKS worker nodes. If your nodegroup runs Graviton
# (arm64), change --platform below to linux/arm64.
# ─────────────────────────────────────────────────────────────────────────────

# Build stage
FROM --platform=linux/amd64 node:20-alpine AS builder

WORKDIR /app

# Build arguments for environment variables (Vite embeds these at build time)
ARG VITE_API_BASE_URL=https://api.cryptution.com
ARG VITE_SOCKET_URL=wss://api.cryptution.com

# Set environment variables for build
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_SOCKET_URL=$VITE_SOCKET_URL

# Install deps (better caching)
COPY package*.json ./
RUN npm ci

# Copy source
COPY index.html ./
COPY vite.config.ts ./
COPY tsconfig*.json ./
COPY components.json ./
COPY public ./public
COPY src ./src

# Build (VITE_* env vars are embedded into the bundle)
RUN npm run build

# ─────────────────────────────────────────────────────────────────────────────
# Production stage - lightweight static server
FROM --platform=linux/amd64 node:20-alpine AS production

WORKDIR /app

# Install a tiny static file server
RUN npm install -g serve

# Copy built assets
COPY --from=builder /app/dist ./dist

# Non-root user (security)
RUN addgroup -S app && adduser -S app -G app
USER app

# Expose port (match your K8s service)
EXPOSE 4001

# Healthcheck (optional)
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:4001 || exit 1

# Start static server with SPA fallback
CMD ["serve", "-s", "dist", "-l", "4001"]