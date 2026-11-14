# Backend Doc: src/app.js

## Simple English Meaning

This file creates the Express app.

Express is the framework we use to create the backend server.

This file sets up middleware, routes, health check, 404 handling, and error handling.

## Why We Use It

We use it because the backend needs an Express app to receive requests and send responses.

## How We Use It

We require Express, CORS, and the API router.

Then we add:

- CORS
- JSON body parser
- request logger
- API routes
- health check
- 404 handler
- error handler

## Line-By-Line Code Explanation In English

- Line 1: require Express.
- Line 2: require CORS.
- Line 3: require all API routes.
- Line 4: require error handler.
- Line 6: create Express app.
- Line 9: allow cross-origin requests.
- Line 10: allow JSON data in request body.
- Line 13-16: log every request for debugging.
- Line 19: mount all API routes under `/api`.
- Line 22-24: health check route.
- Line 27-29: 404 route for unknown paths.
- Line 32: use error handler at the end.

## How To Use It

This app is used by `src/server.js`.

## Important Notes

- Error handler must be last.
- API routes are mounted under `/api`.
- Health check is at `/`.
