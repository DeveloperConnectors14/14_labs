# ---------- Stage 1: Build ----------
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ---------- Stage 2: Production ----------
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
# Newsletter subscribers (SQLite file). Mount a Docker volume here so the list
# survives rebuilds; see docs/NEWSLETTER_PLAN.md.
RUN mkdir -p /app/data
ENV DATA_DIR=/app/data
# node:sqlite prints an "experimental" notice at start-up; hide only that notice.
ENV NODE_OPTIONS=--disable-warning=ExperimentalWarning
EXPOSE 3000
CMD ["node", "server.js"]
