FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json vitest.config.ts ./
COPY packages ./packages
COPY apps ./apps
COPY data ./data
COPY docs/images ./docs/images

RUN npm ci

EXPOSE 5173

CMD ["npm", "run", "dev"]
