FROM node:18-bullseye
WORKDIR /srv/project
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node","server.js"]
