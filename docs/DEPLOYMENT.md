# Deployment

Two Render services. The Git branch that has this code at the repository root is **current-app**.

| | Frontend | Backend |
| --- | --- | --- |
| URL | https://apna-khata-frontend.onrender.com | https://apna-khata-backend.onrender.com |
| Service | `apna_khata_frontend` or `apna-khata-frontend` | `apna-khata-backend` |
| Branch | `current-app` | `current-app` |
| Root directory | empty | empty |
| Build | `cd frontend && npm install && npm run build` | `cd backend && npm install` |
| Publish / start | publish `frontend/dist` | `cd backend && npm start` |

GitHub's older `main` branch keeps the app inside a `khata_ai/` folder. A root directory of `backend` does not exist on that branch. A root directory of `khata_ai/backend` does not exist on `current-app`. Leave Root Directory empty and `cd` into the folder in the build and start commands.

## Environment on the backend service

Set these in Render → **apna-khata-backend** → **Environment**, then deploy. Copy the values from your local `backend/.env`. Do not commit that file.

| Key | Notes |
| --- | --- |
| `MONGODB_URI` | Required. The running process uses this only after a successful deploy |
| `JWT_SECRET` | Use a long private string. Changing it logs every existing browser out |
| `JWT_EXPIRES_IN` | `7d` if you set it |
| `GEMINI_API_KEY` | Optional. Name is case-sensitive |
| `GEMINI_MODEL` | `gemini-3.6-flash` |
| `PORT` | Render can set this itself. The app reads `process.env.PORT` |

On the frontend service, set this **before** the build. Vite bakes it into the JavaScript:

| Key | Value |
| --- | --- |
| `VITE_API_URL` | `https://apna-khata-backend.onrender.com` |

## Atlas

Render's servers are not your home IP. In **Network Access**, allow `0.0.0.0/0` so the live API can open MongoDB. After you add it, deploy the backend again if it had already started and failed to connect.

## How to tell a deploy worked

Backend logs should include:

```text
[db] connected to MongoDB
[env] GEMINI_API_KEY=SET
[env] MONGODB_URI=SET
Server running on http://localhost:5000
```

Then:

- `GET /` returns the running message. This can also be true when the database is down.
- `POST /api/auth/login` with an unknown email returns `401` and `No account with this email. Register first.`
- A `500` that says `users.findOne() buffering timed out` means this running process is not connected. Check `MONGODB_URI` and Atlas, then deploy again. A failed deploy leaves the previous process in place, so the health URL can look fine while login is still broken.

`npm audit` vulnerability lines during install are warnings. **Build successful** is the line that matters.

The free instance sleeps when idle. The first request after that can take about a minute.

## Gemini expiry

Replace `GEMINI_API_KEY` on the backend service and deploy the backend only. The frontend does not hold the key. Uploads and fixed chat phrases keep working. Unknown shops stay Other, and free-form chat uses the fallback sentence, until the new key is live.
