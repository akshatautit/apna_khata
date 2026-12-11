# Database

Khaata stores data in one MongoDB database named **khaata**. The React app never talks to MongoDB. Only the Express API does, through Mongoose.

```text
Browser
   |  JWT in the Authorization header
   v
API
   |  mongoose
   v
khaata
   users
   statements
```

In Atlas: **Database → Cluster0 → Browse Collections → khaata**.

## users

One document is one account. Model: `backend/src/models/User.js`.

| Field | Meaning |
| --- | --- |
| `_id` | Account id. MongoDB creates it. A statement's `user` field stores this value. |
| `name` | Name shown in the sidebar. If register leaves it blank, the API uses the part of the email before `@`. |
| `email` | Login email, stored in lowercase. Unique. |
| `passwordHash` | bcrypt hash. The typed password is never stored. |
| `createdAt`, `updatedAt` | When the account was created and last changed. |

Register (`POST /api/auth/register`) hashes the password and inserts one document, then returns a JWT. Login (`POST /api/auth/login`) finds the email with `User.findOne` and compares the password with `bcrypt.compare`.

The JWT is not a field in this collection. It is only a signed string in the browser. After `jwt.verify`, the API reads `sub` and uses that as the user id for database queries.

`findOne() buffering timed out` means Mongoose waited for a connection and did not get one. It does not mean the password was wrong. On Render, that happens when `MONGODB_URI` is missing on the running process, or Atlas Network Access blocked Render. The health URL can still say the backend is running.

## statements

One document is one upload. Model: `backend/src/models/Statement.js`. Writes go through `backend/src/services/historyStore.js`.

| Field | Meaning |
| --- | --- |
| `_id` | This upload's id. |
| `user` | `_id` of the account that uploaded it. This is the link to `users`. |
| `fileName` | Original file name. |
| `uploadedAt` | Exact upload time. |
| `uploadedDate` | `YYYY-MM-DD`. History groups by this. |
| `totalPages` | PDF page count. |
| `transactionCount` | How many money rows the parser found. |
| `summary` | Totals for the file. |
| `transactions` | The money rows. Empty when the parser finds none. |

`summary` contains `totalSpent`, `totalReceived`, `net`, `ledgerScore`, `transactionCount`, and `categories`. Each category has `name`, `spent`, `received`, and `count`.

Each transaction contains `sno`, `date` (`DD/MM/YYYY`), `rawDate`, `merchant`, `category`, `type` (`debit` or `credit`), `amount`, and `balance` when the PDF has a running balance.

The PDF file is not stored.

## How a row gets its transaction count

`parseTransactions` picks PhonePe or bank from the extracted text.

- PhonePe text looks like `Oct 15, 2026` and `DEBIT ₹250`.
- Bank text looks like `1 15.10.2026 ... 250.00 10000.00`.

A file in one of those shapes is saved with a real count. A file in neither shape, such as an invoice, is still saved. Its `transactionCount` is 0, `transactions` is `[]`, and the score stays 50.

## Who can see a statement

`getEntries` filters with `{ user: userId }` from the token. Logging in as one account does not return another account's uploads. Chat uses the newest document from that same list.

## Collections are not the token

```text
users._id  =  6ad0a308887e9c091ab9eea9
statements.user  points at that same id
JWT sub  is a copy of that id, signed, living in the browser
```
