# Backend Doc: src/routes/index.js

## Simple English Meaning

This file combines all backend routes into one router.

## Why We Use It

We use it to keep route management clean.

## How We Use It

It creates a router and mounts:

- `/api/auth`
- `/api/statements`
- `/api/chat`

## Line-By-Line Code Explanation In English

- Line 1: Require Express Router.
- Lines 2-4: Require all routers.
- Line 6: Create router.
- Lines 8-10: Mount routers.
- Line 12: Export router.

## How To Use It

Used in `src/app.js` under `/api`.

## Important Notes

All routes are under `/api`.
