# Dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
ARG APP_VERSION_NEXUS=2025.15.03.0101-3574902
COPY package.json yarn.lock ./
COPY .env* ./
RUN yarn install --frozen-lockfile
COPY . .
RUN sed -i "s/\"version\": \"0.0.0\"/\"version\": \"$APP_VERSION_NEXUS\"/g" package.json
RUN ls -la .env*
ARG NODE_ENV
ENV NODE_ENV=$NODE_ENV
RUN yarn build:$NODE_ENV

FROM node:22-alpine AS development
WORKDIR /app
COPY package*.json yarn.lock ./
RUN yarn install --frozen-lockfile
EXPOSE 5173
CMD ["yarn", "run", "dev"]

FROM nginx:alpine AS production
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]