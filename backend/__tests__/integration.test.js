import request from 'supertest';
import app from '../src/server.js';
import pool, { migrate } from '../src/db.js';

beforeAll(async () => {
  process.env.DB_HOST = process.env.DB_HOST || '127.0.0.1';
  await migrate();
});

afterAll(async () => {
  await pool.end();
});

describe('Devices API', () => {
  let createdId;

  it('POST /api/devices cria dispositivo', async () => {
    const res = await request(app)
      .post('/api/devices')
      .send({ name: 'Dev 1', mac: 'AA:BB:CC:DD' })
      .expect(201);
    expect(res.body).toHaveProperty('id');
    createdId = res.body.id;
  });

  it('GET /api/devices lista dispositivos', async () => {
    const res = await request(app).get('/api/devices').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('PATCH /api/devices/:id/status alterna status', async () => {
    const res = await request(app)
      .patch(`/api/devices/${createdId}/status`)
      .expect(200);
    expect(['ATIVO', 'INATIVO']).toContain(res.body.status);
  });

  it('POST /api/devices valida duplicidade de mac', async () => {
    const first = await request(app)
      .post('/api/devices')
      .send({ name: 'Dev 2', mac: '11:22:33:44' })
      .expect(201);
    expect(first.body.mac).toBe('11:22:33:44');

    await request(app)
      .post('/api/devices')
      .send({ name: 'Dev dup', mac: '11:22:33:44' })
      .expect(409);
  });
});
