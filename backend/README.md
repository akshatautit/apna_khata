# Backend

Express API for Khaata AI. It registers users, checks passwords, parses PDFs, saves statements in MongoDB, and answers chat from the latest statement.

## Commands

```bash
npm install
npm run dev      # nodemon
npm start        # node src/server.js
```

Default port is 5000. Environment variables are listed in [docs/SETUP.md](../docs/SETUP.md).

## Layout

```text
src/
├── server.js                 # connectDB, then listen
├── app.js                    # cors, json, request log, /api, GET /, errors
├── db.js
├── config/env.js
├── models/User.js
├── models/Statement.js
├── routes/index.js           # /auth  /statements  /chat
├── controllers/
│   ├── auth.controller.js    # register, login, me
│   ├── statement.controller.js
│   └── chat.controller.js
├── middlewares/
│   ├── auth.js               # issueToken and auth(true)
│   ├── upload.js
│   └── errorHandler.js
└── services/
    ├── pdfParser.js
    ├── statementParser.js
    ├── aiCategorizer.js
    ├── aiAnalyst.js
    └── historyStore.js
```

## Request path

```text
route → auth and/or upload → controller → service → MongoDB or Gemini
```

`GET /` skips auth and MongoDB. Login is the first route that queries `users`.

Full endpoint list: [docs/API.md](../docs/API.md).
Data model: [docs/DATABASE.md](../docs/DATABASE.md).
