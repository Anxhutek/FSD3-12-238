FROM node:22-alpine

WORKDIR /app

# copy package files first, so npm install is cached until they change
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
EXPOSE 3000

# do not run the app as root
USER node

CMD ["node", "server.js"]
