# Backend Doc: src/models/Statement.js

## Simple English Meaning

This file defines the database structure for a saved bank or PhonePe statement.

## Why We Use It

We use it to store uploaded statements in MongoDB.

## How We Use It

It defines:

- transaction categories
- individual transactions
- summary data
- full statement document

## Line-By-Line Code Explanation In English

### Lines 1-2
- Line 1: We require Mongoose.
- Line 2: We start a category schema.

### Lines 3-11: Category Schema
- Lines 3-11: Defines category name, spent amount, received amount, and count.

### Lines 13-25: Transaction Schema
- Lines 13-25: Defines transaction fields like serial number, date, merchant, category, type, amount, and balance.

### Lines 27-37: Summary Schema
- Lines 27-37: Defines summary fields like total spent, total received, net, ledger score, transaction count, and categories.

### Lines 39-51: Statement Schema
- Lines 39-51: Defines full statement fields like user, file name, dates, pages, count, summary, and transactions.

### Line 53
- Line 53: Exports the Statement model.

## How To Use It

Used by history store to save and read statements.

## Important Notes

- The user field links statement to a user.
- Transactions are stored as subdocuments.
