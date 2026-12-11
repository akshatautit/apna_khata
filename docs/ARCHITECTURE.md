# Architecture

This is how Khaata AI is built and how one request travels through it.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router 7, Axios |
| Backend | Node.js, Express 5 (CommonJS) |
| Login | bcryptjs password hashes, JWT (`jsonwebtoken`) |
| Upload | Multer, PDF kept in memory, 10 MB max |
| PDF text | `pdf-parse` v2 |
| AI | Google Gemini through `axios` |
| Database | MongoDB Atlas, Mongoose |
| Hosting | Render. Frontend static site, backend web service |

## Folder layout

```text
khata_ai/
├── frontend/src/
│   ├── main.jsx
│   ├── App.jsx                      # routes and sidebar
│   ├── api.js                       # adds the Bearer token
│   ├── context/AuthContext.jsx      # saves khata_token
│   └── pages/                       # Login, Register, Statements, History, Chat
├── backend/src/
│   ├── server.js                    # connect MongoDB, then listen
│   ├── app.js                       # cors, json, logger, /api, health, errors
│   ├── db.js                        # mongoose.connect
│   ├── config/env.js                # port, mongo URI, JWT secret, JWT expiry
│   ├── models/User.js
│   ├── models/Statement.js
│   ├── routes/                      # auth, statements, chat
│   ├── controllers/                 # register, login, upload, history, chat
│   ├── middlewares/
│   │   ├── auth.js                  # create and check the JWT
│   │   ├── upload.js                # PDF only
│   │   └── errorHandler.js
│   └── services/
│       ├── pdfParser.js
│       ├── statementParser.js       # bank + PhonePe, summary, keywords
│       ├── aiCategorizer.js         # Gemini for leftover shops
│       ├── aiAnalyst.js             # Gemini for free-form chat
│       └── historyStore.js          # save and list statements
└── docs/
```

## Startup

`server.js` calls `connectDB()`. If `MONGODB_URI` is missing or Atlas rejects the IP, the error is logged and the HTTP server still starts. `GET /` can return "backend is running" while login fails, because login is the first place that actually queries `users`.

## Middleware, in order

Every request passes through `app.js`:

1. `cors()` so the React origin can call the API.
2. `express.json()` so login and chat can read a JSON body.
3. A logger: `[req] POST /api/auth/login`.
4. The router at `/api`.
5. `GET /`, which does not touch the database.
6. A 404 JSON response for unknown paths.
7. `errorHandler`, which must stay last.

Route middleware is extra:

| Middleware | Where | What it does |
| --- | --- | --- |
| `auth(true)` | upload, history, chat, `/api/auth/me` | Requires `Authorization: Bearer <token>`. Verifies the signature with `JWT_SECRET`. Sets `req.user = { id, email }`. Missing or bad token returns 401. |
| `upload.single("statement")` | `POST /api/statements/upload` | Accepts one PDF in memory. Rejects other types and files over 10 MB. |

`auth(false)` exists in the code for an optional token. The current routes all use `auth(true)`.

## JWT

The token is created only in `issueToken` (`backend/src/middlewares/auth.js`):

```js
jwt.sign(
  { sub: userId, email },
  jwtSecret,
  { expiresIn: "7d" }
)
```

`sub` is the MongoDB user `_id`. Register calls `issueToken` after `User.create`. Login calls it after `bcrypt.compare` succeeds. The browser stores the string in `localStorage` as `khata_token`. `frontend/src/api.js` copies it onto later requests. The token is not written to MongoDB.

## Upload pipeline

`POST /api/statements/upload` runs this sequence:

1. `auth` sets `req.user.id`.
2. Multer puts the PDF buffer on `req.file`.
3. `pdfParser.extractPdfText` returns `{ text, pages }`.
4. `statementParser.parseTransactions` chooses a layout.
   - PhonePe when the text has dates like `Oct 15, 2026`, or the phrase `Transaction Statement for`.
   - Otherwise the bank layout: a line like `1 15.10.2026 remark`, then amount and running balance. Debit or credit comes from how the balance changed.
5. Keyword rules set a category. Names still marked `Other` go to `aiCategorizer`. One Gemini call returns a map of merchant to category. A failed call leaves those rows as `Other`.
6. `buildSummary` adds spent, received, net, ledger score, and category totals.
7. `historyStore.addEntry` inserts one `statements` document with `user` set to the logged-in id.

The PDF bytes are discarded after parsing.

The ledger score is `(received - spent) / received`, clamped from 0 to 100. A file that parses to zero transactions is still saved, with score 50 and an empty `transactions` array. That is what happened to the invoice in the database. A matching bank or PhonePe PDF is saved with a real count.

## Chat pipeline

`POST /api/chat/message` loads the newest statement for `req.user.id` only.

Known phrases are answered from the saved numbers, with no Gemini call: a category name, `total spent`, `kharcha`, `received`, `net`, `ledger score`, `how many`, `overview`, and a greeting. Matching is by whole word, so `which` is not treated as `hi`, and `spending` is not treated as `spent`.

The Spent / Received / Net / Score strip is returned only for `overview`. Other fixed answers are one sentence.

Anything else is sent to `aiAnalyst` with the summary and at most 120 transactions. Gemini is told to answer only from that JSON. If the key is missing or the call fails, the API returns the fixed "I didn't quite get that" message.

## Where Gemini can fail without breaking the app

| Moment | If Gemini fails |
| --- | --- |
| Upload categorization | Unknown shops stay `Other`. The statement still saves. |
| Free-form chat | The user sees the fallback sentence. Fixed phrases still work. |
| Login, history, keyword totals | Gemini is not involved. |
