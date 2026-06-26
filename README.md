# Mobile (Expo) + Backend (Express)

Repositório contendo:
- **academy-app/**: aplicação mobile em **Expo/React Native**.
- **academy-backend/**: backend em **Node.js/Express** para persistir **check-ins**.

## Visão geral da integração (check-ins)
A aplicação mobile envia check-ins para o backend via HTTP:
- `POST /api/checkins` para gravar um check-in.
- `GET /api/checkins` para listar o histórico.

O backend salva os check-ins em um arquivo **local** JSON (`academy-backend/data/checkins.json`).

No app `academy-app/`, o endpoint do backend é definido via constante em `academy-app/src/utils/api.js`.

## Estrutura do projeto

### `academy-app/`
Expo/React Native:
- `App.js`: configuração principal de navegação (tabs).
- `src/screens/`: telas do app.
- `src/utils/`:
  - `api.js`: integração com o backend (fetch/listar e criar check-ins).
  - `distance.js`: utilitários relacionados à distância.

Arquivo de configuração:
- `app.json`: configurações do Expo (nome, ícone, splash, etc.).

### `academy-backend/`
Express:
- `server.js`: API REST (`/api/checkins`) e persistência em arquivo.
- `data/checkins.json`: banco de dados local (JSON).

## Pré-requisitos
- Node.js instalado (versão compatível com o Expo/React Native do projeto).
- Para desenvolvimento mobile: ambiente do Expo (Android/iOS/Web) conforme docs do Expo.

## Como executar localmente

### 1) Rodar o backend

1. Entre em `academy-backend/`.
2. Instale dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```

O backend roda em:
- `http://localhost:3000`

Endpoints:
- `GET /api/checkins`
- `POST /api/checkins`

O servidor usa CORS e cria automaticamente `data/checkins.json` se não existir.

#### Dados esperados no `POST /api/checkins`
Campos obrigatórios:
- `userLatitude`
- `userLongitude`
- `spotId`
- `spotName`

Campos opcionais:
- `spotBairro`
- `spotAddress`
- `distance`

### 2) Rodar a aplicação mobile (Expo)

1. Entre em `academy-app/`.
2. Instale dependências:
   ```bash
   npm install
   ```
3. Rode o app:
   ```bash
   npm start
   ```

Opções comuns:
- Android: `npm run android`
- iOS: `npm run ios`
- Web: `npm run web`

#### Ajustar o endereço do backend no app
O arquivo `academy-app/src/utils/api.js` contém:
- `BACKEND_URL = 'http://192.168.1.103:3000'`

Para rodar localmente no seu computador, altere esse valor para o IP/URL que permita ao celular emular acesso ao seu PC.
- Se estiver usando o celular na mesma rede Wi‑Fi, normalmente usa-se o **IP local** da máquina (ex.: `http://192.168.x.x:3000`).
- Se você estiver testando somente no mesmo host (ex.: web/local), ajuste conforme necessário.

## Testes manuais (scripts de teste)
No diretório raiz existem scripts:
- `test-backend.js`: faz `POST` e depois `GET` no backend.
- `test-api.js`: faz chamada ao endpoint externo do Recife (Dados Recife).

Exemplo de uso do backend test:
```bash
node test-backend.js
```
(assumindo que o backend `academy-backend/` já está rodando em `localhost:3000`).

## Notas importantes
- A persistência do backend é **file-based** (JSON). Ao reiniciar, os check-ins permanecem no arquivo `academy-backend/data/checkins.json`.
- O app mobile faz chamadas ao backend usando `fetch` (vide `academy-app/src/utils/api.js`).

## Integração com dados externos (Academias Recife)
O app também consome dados externos de “Dados Recife” (API de datastore), filtrando registros que possuem `LATITUDE` e `LONGITUDE`.
Isso acontece via `fetchAcademias()` em `academy-app/src/utils/api.js`.

