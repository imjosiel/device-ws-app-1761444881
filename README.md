# Device WS App (Node.js + Vue 3 + MySQL + Socket.io)

App para cadastrar dispositivos e atualizar status em tempo real.

## Stack
- Backend: Node.js (Express) + MySQL (mysql2) + Socket.io
- Frontend: Vue 3 + Vite + Socket.io client
- Testes: Jest + Supertest (integração) e unitário
- Docker: docker-compose (mysql, backend, frontend)

## Como rodar com Docker
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# Ajuste as variáveis se necessário

docker compose up --build
```
- Backend: http://localhost:3001
- Frontend: http://localhost:5173

## Testes (backend)
- Suba apenas o MySQL (ou use algum MySQL local com .env.test):
```bash
docker compose up -d mysql
cd backend
cp .env.example .env.test
# (opcional) ajuste as variáveis para apontar para o mysql do compose
# Rode os testes
yarn install
yarn test
```

## Endpoints
- POST /api/devices
- GET /api/devices
- PATCH /api/devices/:id/status

## Eventos Socket.io
- device:created (payload: device)
- device:status (payload: { id, status })

## Observações
- Tabela é criada automaticamente se não existir
- `mac` é único; retornamos 409 em duplicidade
- Todos elementos interativos no frontend possuem `data-testid`
