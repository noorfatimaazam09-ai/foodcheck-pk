// Minimal local dev server that serves api/analyze.js the same way Vercel
// would in production. Only used for `npm run dev` (local testing) — the
// real deployment uses Vercel's native /api serverless function support.
import http from 'node:http';
import handler from './api/analyze.js';

const PORT = 8787;

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', async () => {
    try {
      req.body = body ? JSON.parse(body) : {};
    } catch {
      req.body = {};
    }

    const jsonRes = {
      statusCode: 200,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(payload) {
        res.writeHead(this.statusCode, {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        });
        res.end(JSON.stringify(payload));
      },
    };

    try {
      await handler(req, jsonRes);
    } catch (err) {
      console.error(err);
      jsonRes.status(500).json({ error: 'Local dev server error' });
    }
  });
});

server.listen(PORT, () => {
  console.log(`Local /api dev server running at http://localhost:${PORT}`);
});
