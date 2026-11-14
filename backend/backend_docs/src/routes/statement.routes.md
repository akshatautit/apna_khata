# Backend Doc: src/routes/statement.routes.js

## Simple English Meaning

This file defines statement upload and history routes.

## Why We Use It

We use it to let users upload PDF and view history.

## How We Use It

- `POST /api/statements/upload` with auth and upload middleware.
- `GET /api/statements/history` with auth.

## Line-By-Line Code Explanation In English

- Line 1: Require Router.
- Line 2: Require upload middleware.
- Line 3: Require statement controller.
- Line 4: Require auth middleware.
- Line 6: Create router.
- Line 8: Upload route.
- Line 9: History route.
- Line 11: Export router.

## How To Use It

Used in `src/routes/index.js`.

## Important Notes

- Upload requires login.
- History requires login.
- Upload accepts PDF.
