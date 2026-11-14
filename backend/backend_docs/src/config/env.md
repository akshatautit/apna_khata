# Backend Doc: src/config/env.js

## Simple English Meaning

This file loads environment variables from the backend `.env` file.

It also gives default values for important settings.

## Why We Use It

We use it to keep environment settings in one place.

## How We Use It

It loads dotenv from the backend root.

Then it exports:

- port
- maxFileSizeMB
- mongoUri
- jwtSecret
- jwtExpiresIn

## Line-By-Line Code Explanation In English

- Line 1: require path.
- Line 2: load environment variables from backend `.env`.
- Line 4-9: export port, max file size, Mongo URI, JWT secret, JWT expiry.

## How To Use It

Use these values in the backend.

## Important Notes

- `JWT_SECRET` should be changed in production.
- `JWT_EXPIRES_IN` default is `7d`.
- `maxFileSizeMB` default is `10`.
- `port` default is `5000`.
