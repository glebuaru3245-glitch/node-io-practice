import http from 'http';
import fs from 'fs/promises';

const PORT = process.argv[2] || 3000;

const server = http.createServer(async (req, res) => {
  // Обробляємо ТІЛЬКИ метод GET та маршрут /sequential
  if (req.url === '/sequential' && req.method === 'GET') {
    const startTime = Date.now();
    try {
      // Послідовне читання за допомогою await
      const a = await fs.readFile('a.txt', 'utf8');
      const b = await fs.readFile('b.txt', 'utf8');
      const c = await fs.readFile('c.txt', 'utf8');
      
      const elapsedMs = Date.now() - startTime;
      const combined = (a.trim() + b.trim() + c.trim());

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ combined, elapsedMs }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
  } else {
    // Всі інші маршрути або неправильні методи повертають 404
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(PORT);