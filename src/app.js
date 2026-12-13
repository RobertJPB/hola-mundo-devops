const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo - DevOps</title>
  <style>
    body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #0f172a; color: #e2e8f0; }
    main { text-align: center; }
    h1 { font-size: 3rem; margin-bottom: .5rem; }
    p { color: #94a3b8; }
  </style>
</head>
<body>
  <main>
    <h1>¡Hola Mundo!</h1>
    <p>Práctica Final DevOps · CI/CD con GitHub Actions, Docker Hub y Render</p>
    <p>Robert Plaza Brito · ITLA</p>
  </main>
</body>
</html>`);
});

app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola Mundo' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

module.exports = app;
