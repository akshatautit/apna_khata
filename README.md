# Khaata AI

Khaata AI reads a bank or PhonePe PDF, sorts the spending into categories, saves it for that user, and answers questions about the latest upload.

The live site is [https://apna-khata-frontend.onrender.com](https://apna-khata-frontend.onrender.com).
The API is [https://apna-khata-backend.onrender.com](https://apna-khata-backend.onrender.com).

## Read these in this order

1. [README.md](README.md) — this page. The whole path in one picture.
2. [docs/FEATURES.md](docs/FEATURES.md) — what each screen does.
3. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — middleware, JWT, upload, Gemini, MongoDB.
4. [docs/DATABASE.md](docs/DATABASE.md) — `users`, `statements`, and how the token id links them.
5. [docs/API.md](docs/API.md) — every endpoint and error message.
6. [frontend/README.md](frontend/README.md) — pages and `khata_token`.
7. [backend/README.md](backend/README.md) — backend folders.
8. [docs/SETUP.md](docs/SETUP.md) — run it on your computer.
9. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — the live Render setup.
10. [docs/FAQ.md](docs/FAQ.md) — short questions and answers. Use this whenever one of the docs is confusing.

## One picture

```text
Browser
  /login  /register  /statements  /history  /chat
        |  Authorization: Bearer <JWT>
        v
Express  backend/src
  auth middleware → controller → service
        |                    |
        v                    v
MongoDB khaata            Gemini
  users                   unknown shop names
  statements              free-form chat questions
```

Register and login check the password, then `issueToken` in `backend/src/middlewares/auth.js` creates the JWT. The browser saves it as `khata_token`. Upload, history, and chat send that token. The API uses the user id inside the token to read and write only that person's statements.

Gemini is used in two places only:

- During upload, for shop names that the keyword list could not categorize (`services/aiCategorizer.js`).
- During chat, when the question is not a fixed phrase (`services/aiAnalyst.js`).

If Gemini is missing or expired, uploads still save and fixed chat phrases still work.
