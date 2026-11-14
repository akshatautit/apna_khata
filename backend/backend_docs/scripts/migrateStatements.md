# Backend Doc: scripts/migrateStatements.js

## Simple English Meaning

This script moves old statement data from one MongoDB database to another.

## Why We Use It

We use it to migrate old statements from the `test` database to the `khaata` database.

## How We Use It

It connects to MongoDB, reads from `test.statements`, and inserts into `khaata.statements`.

## Line-By-Line Code Explanation In English

### Lines 1-2
- Line 1: Require MongoDB client and dotenv.

### Lines 4-8
- Lines 4-8: Remove database name from URI and define source and target.

### Lines 10-16
- Lines 10-16: Connect, get source and target, and check URI.

### Lines 18-39
- Lines 18-39: Read, insert, handle duplicates, count documents.

### Lines 40-47
- Lines 40-47: Close connection and handle errors.

## How To Use It

Run:

```bash
npm run migrate
```

## Important Notes

- Source DB: `test`
- Target DB: `khaata`
- Collection: `statements`
