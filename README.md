# MuvêApp

Aplicativo web responsivo (PWA) para conectar passageiros e motoristas no interior do Ceará, com foco em cidades do interior e operação local.

## Estrutura do projeto
```
frontend/   # PWA (HTML/CSS/JS)
frontend-react/ # Versão React (SPA)
backend/    # API REST (Node.js/Express + SQLite)
docs/       # Modelagem, fluxos e roadmap
```

## Principais entregáveis
- Interface mobile-first preparada para instalação como PWA.
- API REST segura com autenticação por OTP e JWT.
- Modelagem do banco de dados relacional.
- Documentação de fluxos e roadmap de evolução.

## Páginas do frontend
- `index.html` (site público).
- `login.html` e `register.html` (acesso e cadastro).
- `passenger.html` (painel do passageiro).
- `driver.html` (painel do motorista).
- `admin.html` (painel administrativo).
- `ride.html` (acompanhamento de corrida).
- `support.html` (suporte e FAQ).
- `profile.html` (conta e preferências).

## Versão React (SPA)
Uma versão em React está disponível em `frontend-react/` com roteamento interno usando hash.

```bash
cd frontend-react
python -m http.server 5174
```

Acesse `http://localhost:5174/#/passenger` (ou `#/driver`, `#/admin`, `#/ride`, `#/support`, `#/login`, `#/register`, `#/profile`).

### Integração com a API
A SPA React consome a API em `http://localhost:4000`. Inicie o backend antes de testar login OTP, corridas e métricas administrativas.

## Como executar localmente
### Frontend
```bash
cd frontend
python -m http.server 5173
```
Acesse `http://localhost:5173`.

### Backend
```bash
cd backend
npm install
npm run dev
```
A API estará em `http://localhost:4000/health`.

### Endpoints principais (MVP)
- `POST /v1/auth/otp/request` envia OTP para login.
- `POST /v1/auth/otp/verify` autentica e retorna JWT.
- `POST /v1/rides` cria uma corrida (passageiro).
- `PATCH /v1/rides/:id/status` atualiza status (motorista/admin).
- `GET /v1/admin/metrics` métricas básicas do painel.
