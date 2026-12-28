const http = require('http');
const client = require('prom-client');
client.collectDefaultMetrics();
const requests = new client.Counter({
  name: 'app_http_requests_total', help: 'HTTP requests', labelNames: ['status'],
});

http.createServer(async (req, res) => {
  if (req.url === '/metrics') {
    res.setHeader('Content-Type', client.register.contentType);
    return res.end(await client.register.metrics());
  }
  requests.inc({ status: 200 });
  res.end('ok\n');
}).listen(3001);
