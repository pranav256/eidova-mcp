FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY src ./src
COPY vendor ./vendor
COPY assets ./assets
COPY content ./content
COPY tsconfig.json tsup.config.ts ./
COPY LICENSE NOTICE server.json ./
RUN npm run build && npm prune --omit=dev

FROM node:24-alpine
WORKDIR /app
COPY --from=build --chown=node:node /app/package*.json /app/server.json /app/LICENSE /app/NOTICE ./
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/assets ./assets
COPY --from=build --chown=node:node /app/content ./content
COPY --from=build --chown=node:node /app/vendor/upstream/LICENSE /app/vendor/upstream/provenance.json ./vendor/upstream/
RUN mkdir -p /app/.eidova && chown node:node /app/.eidova
USER node
ENV PORT=3000
EXPOSE 3000
CMD ["node", "dist/main.js"]
