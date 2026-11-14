# Backend Doc: package.json

## Simple English Meaning

This file is the backend project information file.

It tells Node.js which packages the backend needs and which commands we can run.

## Why We Use It

We use it to:

- start the backend
- run the backend in development mode
- run the database migration script

## How We Use It

Commands:

- `npm start` → runs `node src/server.js`
- `npm run dev` → runs `nodemon src/server.js`
- `npm run migrate` → runs `node scripts/migrateStatements.js`

## Line-By-Line Code Explanation In English

- Line 1-3: name, version, description of backend.
- Line 5: main entry file is `src/server.js`.
- Lines 7-9: scripts.
- Line 15: `"type": "commonjs"` means we use Common JavaScript, not ES modules.
- Lines 16-24: real packages used by backend.
- Lines 26-28: development packages like nodemon.

## How To Use It

Open the backend folder and run:

```bash
npm start
```

or

```bash
npm run dev
```

## Important Notes

- The backend entry point is `src/server.js`.
- The migration script is in `scripts/migrateStatements.js`.
- We use Common JavaScript style.
