# Backend Doc: src/server.js

## Simple English Meaning

This file starts the backend server.

It connects to the database first, then starts listening for requests.

## Why We Use It

We use it to run the backend.

## How We Use It

It requires the Express app, environment config, and database connection.

Then it runs an async function:

- connect to MongoDB
- start the server
- print logs

## Line-By-Line Code Explanation In English

- Line 1: require Express app.
- Line 2: require port from env.
- Line 3: require connectDB.
- Line 5: start async function.
- Line 7: connect to database.
- Line 8-10: if database fails, log warning, but server still tries to start.
- Line 11: start listening.
- Line 12-16: print server running and environment info.

## How To Use It

Run:

```bash
npm start
```

or

```bash
npm run dev
```

## Important Notes

- Database failure is not fatal for starting the server in this code.
- It prints whether MongoDB URI is set.
- It prints whether Gemini key is set.
