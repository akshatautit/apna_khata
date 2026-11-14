# Backend Doc: src/models/User.js

## Simple English Meaning

This file defines the database structure for a user.

## Why We Use It

We use it to store user registration details and password hash.

## How We Use It

It defines:

- name
- email
- passwordHash

## Line-By-Line Code Explanation In English

- Line 1: We require Mongoose.
- Lines 3-10: We define user schema.
- Line 11: We export the User model.

## How To Use It

Used by auth controller and JWT auth flow.

## Important Notes

- Password is stored as a hash, not plain text.
