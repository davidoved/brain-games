FROM node:20-alpine AS base
RUN npm install -g pnpm

FROM base AS deps
WORKDIR /app
COPY pnpm-workspace.yaml package.json ./
COPY services/api-gateway/package.json ./services/api-gateway/
COPY packages/shared-types/package.json ./packages/shared-types/
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/services/api-gateway/node_modules ./services/api-gateway/node_modules
COPY . .
RUN pnpm --filter @da-brain/shared-types build
RUN pnpm --filter @da-brain/api-gateway build

FROM base AS runner
WORKDIR /app
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 fastify
COPY --from=builder --chown=fastify:nodejs /app/services/api-gateway/dist ./dist
COPY --from=builder --chown=fastify:nodejs /app/services/api-gateway/package.json ./
RUN npm install --production
USER fastify
EXPOSE 3000
ENV NODE_ENV=production
CMD ["node", "dist/server.js"]
