FROM node:24-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG VITE_POKEAPI_URL
ENV VITE_POKEAPI_URL=${VITE_POKEAPI_URL}
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80