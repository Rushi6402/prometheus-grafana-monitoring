FROM node:22-alpine
WORKDIR /app

RUN npm install prom-client@15
copy exporter.js .

CMD ["node","exporter.js"]



