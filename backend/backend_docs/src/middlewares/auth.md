# Backend Doc: src/middlewares/auth.js

## Simple English Meaning

This file handles JWT authentication and token creation.

## Why We Use It

We use it to protect routes and know which user is making the request.

## How We Use It

`auth(required)` returns a middleware.

If required is true, user must be logged in.

If token is missing or invalid, return 401.

If valid, set `req.user`.

`issueToken` creates a JWT token.

## Line-By-Line Code Explanation In English

- Lines 1-2: Require JWT and env secret.
- Lines 4-7: Comment and function `auth`.
- Lines 8-29: Middleware logic.
- Lines 31-37: `issueToken` function.

## How To Use It

Used in auth, statement, and chat routes.

## Important Notes

- Token comes from `Authorization: Bearer <token>`.
- JWT secret is from env.
- Expiry is from env, default `7d`.
