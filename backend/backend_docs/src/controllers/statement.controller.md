# Backend Doc: src/controllers/statement.controller.js

## Simple English Meaning

This file handles uploaded PDF statements and history.

## Why We Use It

We use it to:

- receive the PDF upload
- extract text from PDF
- parse transactions
- categorize spending
- save history
- return response

## How We Use It

There are two functions:

1. `uploadStatement`
2. `getHistory`

## Line-By-Line Code Explanation In English

### Lines 1-4
- Line 1: We need PDF text extractor.
- Line 2: We need transaction parser and summary builder.
- Line 3: We need AI categorizer.
- Line 4: We need history store functions.

### Lines 6-65: `uploadStatement`
- Line 6: Comment says this handles PDF upload.
- Line 7: Function starts.
- Line 8: If no file uploaded, return error.
- Line 12: Log file name and size.
- Line 14: Extract PDF text and page count.
- Line 15: Parse transactions.
- Line 16: Log pages and transaction count.
- Line 18-23: Find unknown merchants from transactions.
- Line 25-39: If unknown merchants exist, call AI to categorize.
- Line 41: Build spending summary.
- Line 43-55: Save entry in history.
- Line 57-64: Return response with fileName, pages, rawText, transactions, summary.

### Lines 67-75: `getHistory`
- Line 67: Function to get history.
- Line 69: Get user ID from request.
- Line 70: Get entries.
- Line 71: Return entries.
- Line 72-74: Handle error and return 500.

## How To Use It

The routes using this controller are:

- `POST /api/statements/upload`
- `GET /api/statements/history`

## Important Notes

- Upload is protected by JWT.
- History is protected by JWT.
- PDF parsing may fail, but response is still sent.
