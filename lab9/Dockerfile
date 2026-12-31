# Stage 1: build the React app
FROM node:22-alpine AS client
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Stage 2: express server + React build (stage 1 tools are not in the final image)
FROM node:22-alpine
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --omit=dev
COPY server/ ./
COPY --from=client /app/client/dist /app/client/dist

ENV NODE_ENV=production
EXPOSE 5000
USER node
CMD ["node", "server.js"]
