<template>
  <div class="container">
    <h1 data-testid="title">Cadastro de Dispositivos</h1>

    <form class="form" @submit.prevent="onSubmit" data-testid="device-form">
      <div class="row">
        <label>Nome</label>
        <input data-testid="input-name" v-model="form.name" required />
      </div>
      <div class="row">
        <label>MAC</label>
        <input data-testid="input-mac" v-model="form.mac" required />
      </div>
      <button data-testid="submit-device" type="submit">Cadastrar</button>
    </form>

    <table class="table" data-testid="devices-table">
      <thead>
        <tr>
          <th>ID</th><th>Nome</th><th>MAC</th><th>Status</th><th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="d in devices" :key="d.id" :data-testid="`device-row-${d.id}`">
          <td>{{ d.id }}</td>
          <td>{{ d.name }}</td>
          <td>{{ d.mac }}</td>
          <td :data-testid="`device-status-${d.id}`">{{ d.status }}</td>
          <td>
            <button :data-testid="`toggle-status-${d.id}`" @click="toggle(d.id)">Alternar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="error" class="error" data-testid="error-msg">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { io } from 'socket.io-client';

const API = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api';
const WS = import.meta.env.VITE_WS_BASE || 'http://localhost:3001';

const form = ref({ name: '', mac: '' });
const devices = ref([]);
const error = ref('');
let socket;

async function fetchDevices() {
  const { data } = await axios.get(`${API}/devices`);
  devices.value = data;
}

async function onSubmit() {
  error.value = '';
  try {
    const { data } = await axios.post(`${API}/devices`, form.value);
    form.value = { name: '', mac: '' };
  } catch (e) {
    error.value = e?.response?.data?.error || 'Erro ao cadastrar';
  }
}

async function toggle(id) {
  error.value = '';
  try { await axios.patch(`${API}/devices/${id}/status`); } catch (e) { error.value = 'Falha ao alternar'; }
}

onMounted(async () => {
  await fetchDevices();
  socket = io(WS);
  socket.on('device:created', (device) => {
    devices.value = [device, ...devices.value];
  });
  socket.on('device:status', ({ id, status }) => {
    const idx = devices.value.findIndex(d => d.id === id);
    if (idx !== -1) devices.value[idx].status = status;
  });
});
</script>

<style>
body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial; }
.container { max-width: 960px; margin: 24px auto; padding: 0 16px; }
.form { display: flex; gap: 16px; align-items: end; margin: 16px 0; }
.row { display: flex; flex-direction: column; gap: 4px; }
input { padding: 8px; border: 1px solid #d0d5dd; border-radius: 8px; }
button { padding: 10px 16px; border: 0; background: #2563eb; color: white; border-radius: 999px; cursor: pointer; }
button:hover { background: #1e40af; }
.table { width: 100%; border-collapse: collapse; }
th, td { padding: 10px; border-bottom: 1px solid #eee; text-align: left; }
.error { color: #dc2626; margin-top: 12px; }
</style>
