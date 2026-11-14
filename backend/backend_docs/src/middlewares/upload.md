# Backend Doc: src/middlewares/upload.js

## Simple English Meaning

This file sets up file upload using Multer.

## Why We Use It

We use it to receive PDF files from the frontend.

## How We Use It

We use Multer with memory storage, so the PDF is kept in memory instead of saved on the server.

We also set a maximum file size and allow only PDF files.

## Line-By-Line Code Explanation In English

- Line 1: We require Multer.
- Line 2: We require maximum file size from environment.
- Line 4: Comment says we store uploaded PDF in memory.
- Line 5: Memory storage is used.
- Line 7: Multer object is created.
- Line 9: File size limit is set.
- Line 10: File filter is set.
- Line 11: If file type is PDF, allow it.
- Line 14: If file type is not PDF, reject it.
- Line 19: Export the upload object.

## How To Use It

Used in statement upload route.

## Important Notes

- Only PDF files are allowed.
- Maximum file size is from environment, default 10 MB.
