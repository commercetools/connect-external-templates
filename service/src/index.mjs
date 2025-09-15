import { createServer } from 'http';

const server = createServer((req, res) => {
  (async () => {
    console.log(JSON.stringify({ host: req.headers.host, path: req.url }));

    // Collect the request body
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', async () => {
      let parsedBody;
      try {
        parsedBody = body ? JSON.parse(body) : undefined;
      } catch (e) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ message: 'Invalid JSON' }));
        return;
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          message: 'Hello, world!',
          path: req.url,
          method: req.method,
          body: parsedBody, // <-- Here is the parsed request body
          session: req.session,
          securedConfig: process.env.SECURE,
        })
      );
    });
  })();
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`⚡️ Proxy application listening on port ${PORT}`);
});
