# Backend Doc: src/db.js

## Simple English Meaning

This file connects the backend to MongoDB using Mongoose.

## Why We Use It

We use it to save and read user statements and chat history from MongoDB.

## How We Use It

It exports `connectDB` and `mongoose`.

`connectDB` checks if `MONGODB_URI` is set.

If not set, it warns and returns false.

If set, it tries to connect with Mongoose.

If connection fails, it throws the error.

## Line-By-Line Code Explanation In English

- Line 1: require Mongoose.
- Line 2: require Mongo URI from env.
- Line 4: define async function `connectDB`.
- Line 5-8: if no Mongo URI, warn and return false.
- Line 10: connect to MongoDB with timeout.
- Line 12: log connected.
- Line 14-16: if error, log and throw.

## How To Use It

Call `connectDB` from `src/server.js`.

## Important Notes

- MongoDB connection is important for history.
- If not connected, history features may not work.
