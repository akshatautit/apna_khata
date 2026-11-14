# Backend Doc: src/services/aiCategorizer.js

## Simple English Meaning

This file uses Gemini AI to categorize unknown merchants.

## Why We Use It

We use it when the keyword-based categorizer does not know a merchant.

## How We Use It

It sends merchant names to Gemini, asks for JSON response, and maps categories.

## Line-By-Line Code Explanation In English

### Lines 1-5
- Line 1: Require Axios.
- Lines 3-5: Get Gemini API key and model.

### Lines 7-9
- Lines 7-9: Log AI status.

### Lines 11-24
- Lines 11-24: Define list of categories.

### Lines 26-37: `parseAiJson`
- Lines 26-37: Clean and parse JSON from AI response.

### Lines 39-44: Comment
- Lines 39-44: Explain fallback-safe behavior.

### Lines 45-98: `aiCategorize`
- Lines 45-98: Call Gemini, parse response, map merchants, fallback on error.

## How To Use It

Used by statement controller.

## Important Notes

- Returns `null` on failure, so upload does not break.
- Uses temperature 0.1 and max output tokens 8192.
- Expects JSON response.
