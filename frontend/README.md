# Frontend

React app for Khaata AI. Vite serves it in development and builds the static site for Render.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
```

Leave `VITE_API_URL` empty locally. `vite.config.js` proxies `/api` to `http://localhost:5000`.

On Render, `VITE_API_URL` must be `https://apna-khata-backend.onrender.com` before the build. The value is compiled into the JavaScript. Changing it later requires another frontend deploy.

## Pages

| Route | Who can open it | What it does |
| --- | --- | --- |
| `/login` | anyone | `POST /api/auth/login`, then stores the token |
| `/register` | anyone | `POST /api/auth/register`, then stores the token |
| `/statements` | logged in | Upload a PDF and show the summary |
| `/history` | logged in | This user's saved uploads, by day |
| `/chat` | logged in | Questions about the newest upload |
| `/` | anyone | Sends you to `/statements` if `khata_token` exists, otherwise `/login` |

`App.jsx` wraps those last three routes in `ProtectedRoute`. The sidebar shows Login and Register for a guest, and Statements, History, Chat, plus Log out, after a token exists.

## Where the token lives

`context/AuthContext.jsx` writes two localStorage keys after a successful response:

- `khata_token` — the JWT string
- `khata_user` — `{ id, name, email }`

`api.js` reads `khata_token` and sets `Authorization: Bearer <token>` on every request. A 401 clears both keys and sends the browser to `/login`, except when you are already on the login or register page.

Inspect → Application → Local Storage only shows `khata_token` after login or register succeeds on that exact site. The Login page, while you are still Guest, is empty on purpose.

## Chat screen

Category buttons come from the latest statement's summary. A category with no rows is not shown. Overview is always shown when a statement exists. The five-number strip is rendered only when the API reply has `type: "summary"` and `focus: "overview"`.
