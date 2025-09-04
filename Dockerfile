FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build
EXPOSE 6040
CMD ["node", "dist/main.js"]
