# Features

What the running app does.

## Accounts

- Register with email and password. Password is stored as a bcrypt hash.
- Login. Wrong email and wrong password are different messages.
- A JWT lasts 7 days and is kept in `localStorage` as `khata_token`.
- Statements, History, and Chat redirect to `/login` when there is no token.
- Logout clears the token. There is no password-reset screen and no delete-account screen.

## PDF upload

- Drag and drop or file picker on `/statements`.
- PDF only, up to 10 MB, checked in the browser and again by Multer.
- The result shows spent, received, net, ledger score, categories, and transactions.
- You can filter by a category or by a search string. The page shows up to 50 rows.

## Parsing

- PhonePe statements: date lines like `Oct 15, 2026`, then `DEBIT` or `CREDIT` and an amount.
- Bank statements: lines like `1 15.10.2026 ... amount balance`.
- Any other PDF is saved with zero transactions. The upload does not fail.

## Categories

Twelve labels: Food, Grocery, Transport, Bills & Utilities, Entertainment, Shopping, Health, Rent, Salary, Transfer, ATM, Other.

Keywords run first. Gemini categorizes the shops that are still Other. If Gemini fails, those shops stay Other and the file still saves.

## History

`/history` lists this user's uploads, grouped by `uploadedDate`. Each card can expand to totals, categories, and the first transactions. Data is in MongoDB, so a Render restart does not erase it.

## Chat

`/chat` answers from the newest upload only.

- Overview shows spent, received, net, score, and transaction count.
- A category chip appears only when that category has rows. Clicking it lists those transactions.
- `total spent`, `net`, `ledger score`, and `how many` answer in one sentence.
- Any other question goes to Gemini with the saved summary and up to 120 transactions.
- No upload yet: the composer stays disabled and the page links to Statements.

## Not built

- Password reset and email verification.
- Deleting or editing a statement.
- Chat across older uploads, or a conversation memory beyond the current page.
- Automated tests for the parsers.
