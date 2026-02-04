# MuvêApp

Aplicativo web responsivo (PWA) para conectar passageiros e motoristas no interior do Ceará, com foco em cidades do interior e operação local.

## Estrutura do projeto
```
frontend/   # PWA (HTML/CSS/JS)
backend/    # API REST (Node.js/Express)
docs/       # Modelagem, fluxos e roadmap
```

## Principais entregáveis
- Interface mobile-first preparada para instalação como PWA.
- API REST segura com base para autenticação JWT.
- Modelagem do banco de dados relacional.
- Documentação de fluxos e roadmap de evolução.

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
