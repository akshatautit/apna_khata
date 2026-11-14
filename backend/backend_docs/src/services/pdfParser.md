# Backend Doc: src/services/pdfParser.js

## Simple English Meaning

This file extracts text from PDF files.

## Why We Use It

We use it to read bank or PhonePe PDF statements.

## How We Use It

It uses `pdf-parse` and returns text plus page count.

## Line-By-Line Code Explanation In English

- Lines 1-2: Require PDFParse and comment.
- Lines 8-15: Extract text and return result.

## How To Use It

Used by statement controller.

## Important Notes

- PDF must be valid.
- Returns text and pages.
