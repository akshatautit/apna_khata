# Khaata AI Backend Documentation

## Simple English Meaning

This folder contains simple English documents for the Khaata AI backend.

The backend is the server side of the Khaata AI project. It does the behind the scenes work.

It:

- talks to the database
- reads uploaded PDF bank or PhonePe statements
- parses the transactions
- categorizes spending using AI
- saves history
- answers chat questions using AI
- returns responses to the frontend

## Why We Use It

We use this documentation so that you can refresh your memory about the backend file by file.

You do not need to open every code file again to remember how the backend works.

## How We Use It

Each backend file has its own markdown document inside this folder.

For every file, the document explains:

- What the file is for
- Why we use it
- How it works
- Each line of code in simple English
- How to use it
- Important notes

## Backend Files Covered In This Documentation

- `backend/package.json`
- `backend/src/app.js`
- `backend/src/server.js`
- `backend/src/db.js`
- `backend/src/config/env.js`
- `backend/src/controllers/statement.controller.js`
- `backend/src/controllers/chat.controller.js`
- `backend/src/controllers/auth.controller.js`
- `backend/src/middlewares/upload.js`
- `backend/src/middlewares/errorHandler.js`
- `backend/src/middlewares/auth.js`
- `backend/src/models/Statement.js`
- `backend/src/models/User.js`
- `backend/src/routes/index.js`
- `backend/src/routes/auth.routes.js`
- `backend/src/routes/statement.routes.js`
- `backend/src/routes/chat.routes.js`
- `backend/src/services/aiAnalyst.js`
- `backend/src/services/aiCategorizer.js`
- `backend/src/services/historyStore.js`
- `backend/src/services/pdfParser.js`
- `backend/src/services/statementParser.js`
- `backend/scripts/migrateStatements.js`

## How The Backend Works In Simple Words

1. The frontend sends a PDF to the backend.
2. The backend uses Multer to receive the PDF in memory.
3. The backend uses `pdf-parse` to read the PDF text.
4. The backend uses custom parsing logic to find transactions.
5. If needed, it uses Gemini AI to categorize unknown merchants.
6. It saves the parsed data into MongoDB.
7. For chat, it uses Gemini function calling or rule-based answers.
8. It sends the response back to the frontend.

## Important Notes

- Backend default port: `5000`
- Frontend local API URL: usually through Vite proxy
- Database: MongoDB
- Auth: JWT
- AI: Gemini
- PDF parsing: `pdf-parse`
- File upload: Multer
- History: MongoDB
- Migration script: moves old statements from `test` database to `khaata` database

## Simple Flow Summary

```text
Frontend -> Backend -> PDF Parser -> Statement Parser -> AI Categorizer -> MongoDB
Frontend -> Backend -> Chat Controller -> Gemini / Rules -> Response
```
