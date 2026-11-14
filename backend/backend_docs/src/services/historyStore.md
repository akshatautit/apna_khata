# Backend Doc: src/services/historyStore.js

## Simple English Meaning

This file saves and reads spending history from MongoDB.

## Why We Use It

We use it to store uploaded statement history.

## How We Use It

It exports `addEntry` and `getEntries`.

## Line-By-Line Code Explanation In English

### Lines 1-2
- Line 1: Require Mongoose and Statement model.

### Lines 4-18: `normalize`
- Lines 4-18: Convert Mongo document to simple object.

### Lines 20-34: `addEntry`
- Lines 20-34: Create new statement entry.

### Lines 36-49: `getEntries`
- Lines 36-49: Get entries sorted by upload date.

## How To Use It

Used by statement and chat controllers.

## Important Notes

- Needs MongoDB connection.
- If not connected, returns empty list.
