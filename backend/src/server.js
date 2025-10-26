import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import createError from 'http-errors';
import { migrate } from './db.js';
import { deviceCreateSchema } from './validators.js';
import { createDevice, listDevices, toggleStatus } from './repository.js';

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*'}));

const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: process.env.CORS_ORIGIN || '*' } });

io.on('connection', () => {});

app.post('/api/devices', async (req, res, next) => {
  try {
    const { error, value } = deviceCreateSchema.validate(req.body);
    if (error) throw createError(400, error.message);
    try {
      const device = await createDevice(value);
      io.emit('device:created', device);
      res.status(201).json(device);
    } catch (e) {
      if (e && e.code === 'ER_DUP_ENTRY') return next(createError(409, 'MAC já cadastrado'));
      return next(e);
    }
  } catch (err) { next(err); }
});

app.get('/api/devices', async (req, res, next) => {
  try { res.json(await listDevices()); } catch (err) { next(err); }
});

app.patch('/api/devices/:id/status', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw createError(400, 'id inválido');
    const next = await toggleStatus(id);
    if (!next) throw createError(404, 'dispositivo não encontrado');
    io.emit('device:status', { id, status: next });
    res.json({ id, status: next });
  } catch (err) { next(err); }
});

app.use((req, res, next) => next(createError(404)));
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Erro interno' });
});

const port = Number(process.env.PORT || 3001);
await migrate();
server.listen(port, () => console.log(`Server on :${port}`));

export default app;
