# Local setup

You need Node.js 20 or newer.

## Install

```bash
cd backend
npm install
cd ../frontend
npm install
```

## Backend environment

Create `backend/.env`. It is gitignored.

```text
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_SECRET=choose-a-long-random-string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your-ai-studio-key
GEMINI_MODEL=gemini-3.6-flash
```

| Variable | Required | Default | Role |
| --- | --- | --- | --- |
| `PORT` | No | `5000` | API port |
| `MONGODB_URI` | Yes, for login and history | empty | Atlas connection. Without it the server starts and database calls fail or return nothing |
| `JWT_SECRET` | Should be set | `khata-dev-secret-change-me` | Signs the login token |
| `JWT_EXPIRES_IN` | No | `7d` | Token lifetime |
| `GEMINI_API_KEY` | No | none | Shop categories and free-form chat. Also accepts `GOOGLE_API_KEY` |
| `GEMINI_MODEL` | No | `gemini-3.6-flash` | Model name |

Get a Gemini key from [Google AI Studio](https://aistudio.google.com/apikey).

In Atlas, **Network Access** must include this computer's IP, or `0.0.0.0/0` while you are developing. If it does not, login fails with `users.findOne() buffering timed out`.

## Frontend environment

`frontend/.env` can leave this empty. Vite then proxies `/api` to `http://localhost:5000` (`frontend/vite.config.js`).

```text
VITE_API_URL=
```

## Run

Two terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`. Register a new account. Old database passwords cannot be recovered because only the hash is stored.

## What to check

- `GET http://localhost:5000/` returns the running message. That alone does not prove MongoDB is up.
- The backend log should include `[db] connected to MongoDB`.
- After login, DevTools → Application → Local Storage → this site shows `khata_token`.
- Upload a PhonePe or bank PDF. History should show it. Chat's `total spent` should match the summary.
