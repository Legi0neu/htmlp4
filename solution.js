const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost`);
  const pathname = url.pathname;

  // 4.1 
  if (req.method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('Welcome to Manual HTTP Router');
  }

  // 4.2
  if (req.method === 'GET' && pathname === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ now: new Date().toISOString() }));
  }

  // 4.3
  if (req.method === 'GET' && pathname === '/echo') {
    const msg = url.searchParams.get('msg') || '';
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end(msg);
  }

  // 4.4 
  if (req.method === 'GET' && pathname === '/sum') {
    const aParam = url.searchParams.get('a');
    const bParam = url.searchParams.get('b');

    if (aParam === null || bParam === null || isNaN(aParam) || isNaN(bParam) || aParam === '' || bParam === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: "Invalid numbers" }));
    }

    const result = Number(aParam) + Number(bParam);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ sum: result }));
  }

  // 4.5

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(port);