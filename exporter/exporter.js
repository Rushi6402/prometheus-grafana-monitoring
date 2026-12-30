const http = require('http');
const client = require('prom-client');

const up = new client.Gauge({ name: 'site_up', help: '1 if the site answers with 2xx' });
const duration = new client.Gauge({ name: 'site_response_seconds', help: 'Site response time' });

http.createServer(async (req, res) => {
  const start = Date.now();
  try {
    const r = await fetch('http://nginx/', { signal: AbortSignal.timeout(5000) });
    up.set(r.ok ? 1 : 0);
  } catch {
    up.set(0);
  }
  duration.set((Date.now() - start) / 1000);
  res.setHeader('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
}).listen(3001);
