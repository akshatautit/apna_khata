# API

Base URLs:

- Local: `http://localhost:5000`
- Live: `https://apna-khata-backend.onrender.com`

Protected routes need this header, which `frontend/src/api.js` adds from `localStorage`:

```text
Authorization: Bearer <token>
```

Errors use `{ "error": "<message>" }`.

## `GET /`

No login. Does not check MongoDB.

```json
{ "message": "Khaata AI backend is running!" }
```

## `POST /api/auth/register`

JSON body: `name` (optional), `email`, `password` (at least 6 characters).

- `201` `{ token, expiresIn, user }` where `user` is `{ id, name, email }`
- `400` email or password missing, or password shorter than 6 characters
- `409` `email already registered`
- `500` database not connected, including `users.findOne() buffering timed out`

## `POST /api/auth/login`

JSON body: `email`, `password`.

- `200` `{ token, expiresIn, user }`
- `400` email or password missing
- `401` `No account with this email. Register first.`
- `401` `Wrong password for this email.`
- `500` database not connected

The token is created by `issueToken` in `backend/src/middlewares/auth.js`. It expires in 7 days.

## `GET /api/auth/me`

Login required. Returns `{ user: { id, name, email } }`. `passwordHash` is not included.

- `401` `Authentication required` or `Invalid or expired token`
- `404` user id in the token no longer exists

## `POST /api/statements/upload`

Login required. `multipart/form-data`, field name `statement`. PDF only, max 10 MB.

`200` body:

```json
{
  "message": "PDF parsed successfully",
  "fileName": "statement.pdf",
  "totalPages": 2,
  "rawText": "...",
  "transactions": [],
  "summary": {
    "totalSpent": 0,
    "totalReceived": 0,
    "net": 0,
    "ledgerScore": 50,
    "transactionCount": 0,
    "categories": []
  }
}
```

A parsed bank or PhonePe file fills `transactions` and the summary. An unmatched PDF still returns 200 with `transactionCount: 0`.

| Status | When |
| --- | --- |
| `400` | No file, not a PDF, or larger than 10 MB |
| `401` | Missing or bad token |
| `500` | The PDF parser threw |

## `GET /api/statements/history`

Login required. Returns `{ entries: [...] }`, newest first, only rows whose `user` is the token's user id. If MongoDB is disconnected, the list is empty rather than a 500.

## `POST /api/chat/message`

Login required. JSON body: `{ "message": "total spent" }`.

Uses only that user's latest statement.

| `type` in the response | When |
| --- | --- |
| `empty` | This user has no statement yet |
| `greeting` | The message is only a greeting |
| `category` | A category name. May include a transaction table |
| `fact` | Spent, received, net, score, or count. One sentence, no stat strip |
| `summary` | `overview`. Includes `summary` so the UI can show the five numbers |
| `analysis` | Gemini answered a free-form question |
| `fallback` | Gemini was unavailable and the phrase was not recognized |
| `error` | The message was blank |

Category chips in the UI are built from the latest statement. The API still accepts a typed category that has zero rows and answers `No "<category>" transactions found`.
