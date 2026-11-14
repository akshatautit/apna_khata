# Backend Doc: src/routes/auth.routes.js

## Simple English Meaning

This file defines user authentication routes.

## Why We Use It

We use it for register, login, and current user.

## How We Use It

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` with auth

## Line-By-Line Code Explanation In English

- Line 1: Require Router.
- Line 2: Require auth controller functions.
- Line 3: Require auth middleware.
- Line 5: Create router.
- Line 6: Register route.
- Line 7: Login route.
- Line 8: Me route with auth.
- Line 9: Export router.

## How To Use It

Used in `src/routes/index.js`.

## Important Notes

- Me route is protected.
- Register and login are public.
