
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ARG BUILD_NUMBER=Local
ARG APP_VERSION=1.0.0

ENV BUILD_NUMBER=${BUILD_NUMBER}
ENV APP_VERSION=${APP_VERSION}
ENV NODE_ENV=production
ENV PORT=3000

USER node

EXPOSE 3000

CMD ["node", "index.js"]
