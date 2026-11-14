# Backend Doc: src/middlewares/errorHandler.js

## Simple English Meaning

This file is a central error handler.

## Why We Use It

We use it to send proper error responses when something goes wrong.

## How We Use It

It checks if the error is a Multer error or a PDF error.

If not, it uses the error status or defaults to 500.

## Line-By-Line Code Explanation In English

- Line 1: We require Multer.
- Line 3: Comment says it converts errors to HTTP responses.
- Line 4: Error handler function starts.
- Line 5: Log error message.
- Line 7-9: If Multer error, return 400 with message.
- Line 10-12: If PDF error, return 400 with message.
- Line 14-17: Return status from error or 500, with error message.

## How To Use It

It must be used last in the Express app.

## Important Notes

- Used in `src/app.js`.
- Must be last middleware.
