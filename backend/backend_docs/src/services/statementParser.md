# Backend Doc: src/services/statementParser.js

## Simple English Meaning

This file parses bank and PhonePe PDF statements into transactions and summaries.

## Why We Use It

We use it to convert raw PDF text into structured spending data.

## How We Use It

It detects Bank or PhonePe format and parses transactions.

## Line-By-Line Code Explanation In English

### Lines 1-4
- Lines 1-4: Regular expressions and constants.

### Lines 6-23
- Lines 6-23: Month map and category rules.

### Lines 25-42
- Lines 25-42: Money and amount extraction.

### Lines 44-56
- Lines 44-56: Type classification.

### Lines 58-77
- Lines 58-77: Merchant extraction.

### Lines 79-99
- Lines 79-99: Category keyword matching.

### Lines 101-103
- Lines 101-103: Date formatting.

### Lines 105-117
- Lines 105-117: `parseTransactions` entry point.

### Lines 119-188
- Lines 119-188: PhonePe transaction parsing.

### Lines 190-197
- Lines 190-197: Finalize transaction.

### Lines 199-257
- Lines 199-257: Bank transaction parsing.

### Lines 259-312
- Lines 259-312: Build summary.

## How To Use It

Used by statement controller.

## Important Notes

- Supports Bank and PhonePe formats.
- Builds spending summary and ledger score.
