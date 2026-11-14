# Backend Doc: src/routes/chat.routes.js

## Simple English Meaning

This file defines chat message route.

## Why We Use It

We use it to let frontend send chat messages to backend.

## How We Use It

- `POST /api/chat/message` with auth.

## Line-By-Line Code Explanation In English

- Line 1: Require Router.
- Line 2: Require chat controller.
- Line 3: Require auth middleware.
- Line 5: Create router.
- Line 7: Message route with auth.
- Line 8: Export router.

## How To Use It

Used in `src/routes/index.js`.

## Important Notes

- Chat route requires login.
- Uses chat controller.
