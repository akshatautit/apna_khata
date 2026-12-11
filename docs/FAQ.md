# Questions and answers

Short answers to the questions that come up while reading the other docs. The longer versions are in the numbered docs.

## Login and the token

### Where is the authorization token created?

In `issueToken` inside `backend/src/middlewares/auth.js`. `jwt.sign` builds it. Register calls that function after the user is saved. Login calls it after the password matches. No other file creates a token.

### Is the token stored in MongoDB?

No. MongoDB stores `name`, `email`, and `passwordHash` in `users`. The browser stores the token in `localStorage` as `khata_token`. Later requests send it as `Authorization: Bearer <token>`.

### Why is Local Storage empty?

You are still on the Login page as Guest, or login did not succeed. `khata_token` is written only after Register or Login returns success. In DevTools, open **Application → Local Storage**, then click the site URL. Clicking the words "Local Storage" only shows the help text. Look under Local Storage, not Cookies.

### Why did login say "invalid credentials" before, and what does it say now?

The old message hid the reason. Login now says `No account with this email. Register first.` or `Wrong password for this email.` The password in the database is a hash, so an old password cannot be looked up. Use Register with a new email if you do not know the old one.

### What is `users.findOne() buffering timed out`?

The API tried to look up a user, but Mongoose was not connected to MongoDB. It waited about 10 seconds and failed. This is not a wrong password. On the live site it means `MONGODB_URI` is not on the running Render process, or Atlas blocked Render's address. `GET /` can still return `Khaata AI backend is running!` because that route never queries the database.

## PDFs and the database

### If I upload a bank statement instead of PhonePe, is the count always 0?

No. The parser picks PhonePe or bank from the text. A bank PDF shaped like `1 15.10.2026 ... amount balance` is saved with real transactions. A PhonePe PDF is saved with real transactions too. The count is 0 only when the text matches neither layout. The invoice already in `khaata` is that case: the file row was saved, and `transactions` is empty.

### Does the PDF itself sit in MongoDB?

No. The API reads the PDF in memory, keeps the numbers, and drops the file. `statements` stores the file name, summary, and transaction rows.

### Why can I see another person's statement in Atlas but not in the app?

Atlas shows every document. The app filters with the user id inside your token. History and Chat only load rows whose `user` equals that id.

## Chat and Gemini

### Why did every question show Spent, Received, Net, and Score?

Those cards are the overview strip. They are supposed to appear only when you ask for Overview. Other questions should be one sentence, or a Gemini answer, without that strip.

### Why were category chips shown when the statement had no rows in that category?

The first version listed every category. The Chat page now builds chips from categories that have a count greater than 0 on the latest statement.

### What if the Gemini key expires?

The app stays up. Keyword categories, upload, history, login, and fixed chat phrases still work. Unknown shops stay **Other**. A free-form chat question gets "I didn't quite get that." Put a new key in `GEMINI_API_KEY` on the backend service and deploy the backend again. The frontend does not have the key.

### Does Chat read all of my old statements?

No. It reads only the newest statement for the logged-in user.

## GitHub and Render

### Is my computer's code the same as GitHub `main`?

Not unless you replaced `main`. This project's new code was pushed to the branch `current-app`. GitHub `main` is the older copy, with the app inside a `khata_ai` folder.

### Why did Render say the root directory `backend` does not exist?

The deploy was using `main`. On `main` the folder is `khata_ai/backend`. On `current-app` the folder is `backend`. Set the service branch to `current-app`, leave Root Directory empty, and use `cd backend && npm install` and `cd backend && npm start`.

### The health URL works, but login is 500. Is the backend fine?

The health URL only proves the Node process is listening. Login is fine only when the logs contain `[db] connected to MongoDB`, or when a wrong email returns 401 `No account with this email` instead of a buffering timeout.

## What is not in the app

There is no password reset, no button to delete a statement, and no chat that combines every upload. Those were not built. They are listed at the end of `docs/FEATURES.md`.
