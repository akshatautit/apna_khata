# Backend Doc: src/services/aiAnalyst.js

## Simple English Meaning

This file handles AI chat answers using Gemini.

## Why We Use It

We use it to let the AI assistant answer user questions about spending.

## How We Use It

It prepares a small statement context, gives Gemini function calling tools, and reads the AI response.

## Line-By-Line Code Explanation In English

### Lines 1-2
- Line 1: We require Axios for HTTP calls.
- Line 2: We load environment variables.

### Line 4
- Line 4: Maximum transactions to send to AI.

### Lines 6-24: `statementContext`
- Lines 6-24: Builds a small JSON context from the latest statement.

### Lines 26-65: `TOOLS`
- Lines 26-65: Defines Gemini tools.

### Lines 67-69: `readModelParts`
- Lines 67-69: Reads text parts from Gemini response.

### Lines 71-148: `answerQuestion`
- Lines 71-148: Calls Gemini, handles function call or text, and returns fallback.

## How To Use It

Used by chat controller.

## Important Notes

- Uses Gemini API key from environment.
- Uses Gemini model from environment, default `gemini-3.6-flash`.
- Max output tokens is 1024.
- Temperature is 0.2.
- Timeout is 20 seconds.
