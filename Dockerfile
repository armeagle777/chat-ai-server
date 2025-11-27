FROM node:20.19.0-bullseye

WORKDIR /app

ENV NODE_ENV=development

COPY package*.json tsconfig.json ./
RUN npm ci

COPY . .

EXPOSE 4444

CMD ["npm", "run", "dev"]
