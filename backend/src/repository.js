import pool from './db.js';

export async function createDevice({ name, mac }) {
  const [rows] = await pool.query('INSERT INTO devices (name, mac) VALUES (?, ?)', [name, mac]);
  const id = rows.insertId;
  const [sel] = await pool.query('SELECT * FROM devices WHERE id = ?', [id]);
  return sel[0];
}

export async function listDevices() {
  const [rows] = await pool.query('SELECT * FROM devices ORDER BY id DESC');
  return rows;
}

export async function toggleStatus(id) {
  const [rows] = await pool.query('SELECT status FROM devices WHERE id = ?', [id]);
  if (rows.length === 0) return null;
  const current = rows[0].status;
  const next = current === 'ATIVO' ? 'INATIVO' : 'ATIVO';
  await pool.query('UPDATE devices SET status = ? WHERE id = ?', [next, id]);
  return next;
}
