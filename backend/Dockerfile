FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* yarn.lock* ./
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; elif [ -f package-lock.json ]; then npm ci; else yarn install; fi
COPY src ./src
EXPOSE 3001
CMD ["node", "src/server.js"]
