# academy-backend (Backend - Node/Express)

## Visão geral
Backend em **Node.js + Express** responsável por persistir e fornecer **check-ins** do app mobile.

- Porta padrão: **3000**
- Persistência: arquivo local JSON
  - `academy-backend/data/checkins.json`

## Pré-requisitos
- Node.js

## Rodar localmente
1. Entre em `academy-backend/`
2. Instale dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```

O servidor fica disponível em:
- `http://localhost:3000`

## Endpoints
### Listar check-ins
- **GET** `/api/checkins`

Resposta (formato):
- `success: true`
- `count: <n>`
- `data: <array de check-ins>`

O backend ordena por `timestamp` (do mais recente para o mais antigo).

### Criar check-in
- **POST** `/api/checkins`

Body (JSON):

Campos **obrigatórios**:
- `userLatitude`
- `userLongitude`
- `spotId`
- `spotName`

Campos **opcionais**:
- `spotBairro`
- `spotAddress`
- `distance`

Resposta de sucesso:
- `success: true`
- `message`
- `data: <checkin criado>`

## Observações técnicas
- O servidor cria automaticamente o diretório `data/` e inicializa `data/checkins.json` com `[]` caso o arquivo não exista.
- CORS está habilitado (`cors()`), permitindo chamadas do app mobile.

## Scripts de teste (no repositório raiz)
No diretório raiz existem testes manuais:
- `test-backend.js`: executa `POST` e depois `GET` no backend.

(Execute garantindo que o backend está rodando em `localhost:3000`).

