# Backend Doc: src/controllers/auth.controller.js

## Simple English Meaning

This file handles user registration, login, and current user info.

## Why We Use It

We use it for user authentication.

## How We Use It

There are three functions:

1. `register`
2. `login`
3. `me`

## Line-By-Line Code Explanation In English

### Lines 1-4
- Line 1: We need bcrypt for password hashing.
- Line 2: We need User model.
- Line 3: We need JWT issue function.
- Line 4: We need JWT expiry from env.

### Lines 6-8
- Lines 6-8: `sanitizeUser` removes password hash before sending user data.

### Lines 11-34: `register`
- Lines 11-17: Get name, email, password. Check required fields and password length.
- Line 19-20: Check if email already exists.
- Line 22: Hash password.
- Line 23-27: Create user.
- Line 29-30: Issue JWT and return token and user.

### Lines 36-55: `login`
- Lines 36-41: Get email and password.
- Lines 43-45: Find user.
- Lines 47-48: Compare password and return token or error.

### Lines 57-66: `me`
- Lines 57-66: Get user by ID, remove password hash, return user.

## How To Use It

Routes:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

## Important Notes

- Passwords are hashed using bcrypt.
- JWT is used for protected routes.
