FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* yarn.lock* ./
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; elif [ -f package-lock.json ]; then npm ci; else yarn install; fi
COPY index.html ./
COPY src ./src
EXPOSE 5173
CMD ["yarn", "dev", "--host", "0.0.0.0"]
