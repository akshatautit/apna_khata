# Backend Doc: src/controllers/chat.controller.js

## Simple English Meaning

This file handles chat messages for the latest uploaded bank or PhonePe statement.

## Why We Use It

We use it to answer user questions about spending, categories, totals, and transactions.

## How We Use It

The frontend sends a chat message to:

```text
POST /api/chat/message
```

This controller:

1. Gets the latest uploaded statement.
2. Checks simple keywords.
3. If the user asks for a list, it returns a list.
4. If the user asks for a category, it returns category totals.
5. If the user asks for total, received, net, score, or count, it returns a simple fact.
6. If the user asks for overview, it returns the summary.
7. Otherwise, it calls Gemini AI through `aiAnalyst`.
8. If Gemini wants to use a tool, it handles it.
9. If Gemini gives text, it returns that.
10. If nothing works, it returns a fallback message.

## Line-By-Line Code Explanation In English

### Lines 1-2
- Line 1: We need `getEntries` from the history store.
- Line 2: We need `answerQuestion` from the AI analyst.

### Lines 4-17
- Lines 4-17: We have a list of categories. These are the spending categories.

### Lines 19-49
- Lines 19-49: We have category aliases. These help match user words like `food`, `grocery`, `transport`, etc.

### Lines 51-58
- Lines 51-58: We have greetings, overview, spent, received, net, score, count, and list phrases.

### Lines 60-63
- Lines 60-63: `latestStatement` function gets the latest saved statement.

### Lines 65-72
- Lines 65-72: `containsAny` checks if the message contains any of the given words.

### Lines 74-90
- Lines 74-90: `categoryTotals` calculates spent and received amounts for a category.

### Lines 92-101
- Lines 92-101: `detectCategory` detects which category the user is asking about.

### Lines 103-105
- Lines 103-105: `mentionsSpend` checks if the user mentions spending or expense.

### Lines 107-127
- Lines 107-127: `listTransactions` filters transactions and prepares a list.

### Lines 129-148
- Lines 129-148: `listReply` creates the reply for a list.

### Lines 150-158
- Lines 150-158: `formatINR` formats numbers as Indian Rupees.

### Lines 160-162
- Lines 160-162: `sendResponse` sends the JSON response.

### Lines 164-306
- Lines 164-306: `chatMessage` function handles the chat request.

Detailed flow of `chatMessage`:

- Lines 165-170: Get the user message and check if it is empty.
- Lines 172-178: Get the latest statement. If no statement exists, return an empty response.
- Lines 180-187: Check if the message is a greeting.
- Lines 189-196: Check if the user wants a list.
- Lines 198-222: Check if the user asks about a category.
- Lines 224-258: Check simple questions about spent, received, net, score, or count.
- Lines 259-266: Check if the user asks for an overview.
- Lines 268-298: Call Gemini AI or handle the tool response.
- Lines 300-306: Return fallback if no answer is found.

## How To Use It

The route is:

```text
POST /api/chat/message
```

It is protected by JWT auth.

## Important Notes

- It uses the latest uploaded statement for the logged-in user.
- It has rule-based answers before using AI.
- It has fallbacks.
- It can return list replies or fact replies.
