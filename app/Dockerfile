FROM node:22-alpine
WORKDIR /app

RUN npm install prom-client@15
copy app.js .

CMD ["node","app.js"]



