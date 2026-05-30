import http from 'http';
import crypto from 'crypto';

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Обробляємо ТІЛЬКИ метод GET та маршрут /crypto
  if (req.url === '/crypto' && req.method === 'GET') {
    const startTime = Date.now();
    let completed = 0;
    const totalTasks = 8;

    // Запускаємо 8 паралельних важких криптографічних задач
    for (let i = 0; i < totalTasks; i++) {
      crypto.pbkdf2('secret-pass', 'salt-str', 100000, 64, 'sha512', () => {
        completed++;
        if (completed === totalTasks) {
          const durationMs = Date.now() - startTime;
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ tasks: totalTasks, durationMs }));
        }
      });
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(PORT);README.md