const request = require('supertest');
const app = require('../src/app');

describe('Aplicación Hola Mundo', () => {
  test('GET / responde 200 y muestra "Hola Mundo"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hola Mundo');
  });

  test('GET /api/saludo devuelve el mensaje en JSON', async () => {
    const res = await request(app).get('/api/saludo');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ mensaje: 'Hola Mundo' });
  });

  test('GET /health indica que el servicio está activo', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('Una ruta inexistente responde 404', async () => {
    const res = await request(app).get('/no-existe');
    expect(res.statusCode).toBe(404);
  });
});
