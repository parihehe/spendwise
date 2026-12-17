# Spendwise

A small full-stack expense tracker built with the MERN stack. It solves a simple, everyday problem: knowing where your money goes. Add expenses, edit or delete them, filter by category and see a running total broken down by category.

## Features
- Create, read, update and delete expenses (title, amount, category, date, note)
- Filter the list by category
- Summary: total spent plus per-category totals (MongoDB aggregation)
- Server-side validation (express-validator + Mongoose schema) with clear error messages
- Central error handling: 400 (validation / bad id), 404 (not found / unknown route), 500 (unexpected)
- Automated API tests (Jest + Supertest + in-memory MongoDB)

## Tech stack
MongoDB + Mongoose · Express.js · React 18 (Vite) · Node.js · Jest/Supertest

## Architecture
```
spendwise/
├── server/
│   ├── src/
│   │   ├── config/db.js            # Mongo connection
│   │   ├── models/Expense.js       # schema + constraints
│   │   ├── controllers/            # request handling logic
│   │   ├── routes/                 # URL → controller mapping
│   │   ├── middleware/             # validation, 404 + error handler
│   │   ├── app.js                  # express app (importable for tests)
│   │   └── server.js               # DB connect + listen
│   └── tests/expense.test.js
└── client/
    └── src/
        ├── api.js                  # all fetch calls in one place
        ├── App.jsx                 # state + data loading
        └── components/             # ExpenseForm, ExpenseList, Summary
```
Flow: React component → `api.js` → Express route → validator → controller → Mongoose → MongoDB. In development, Vite proxies `/api` to the server so no CORS setup is needed.

### API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses?category=Food&from=&to=` | List (optional filters) |
| GET | `/api/expenses/summary` | Total and per-category totals |
| GET | `/api/expenses/:id` | Single expense |
| POST | `/api/expenses` | Create |
| PUT | `/api/expenses/:id` | Update (partial allowed) |
| DELETE | `/api/expenses/:id` | Delete |

## Setup
Prerequisites: Node.js 18+, and MongoDB running locally (or a MongoDB Atlas URI).

```bash
git clone <your-repo-url>
cd spendwise

# backend
cd server
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run dev               # http://localhost:5000

# frontend (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## Tests
```bash
cd server && npm test
```
Tests spin up an in-memory MongoDB, so no local database is needed. They cover create/validation failures, filtering, update, delete, bad/missing ids and the summary aggregation.

## Screenshots
<!-- TODO: add screenshots to /docs and link them here -->
![Home](docs/home.png)

## AI development experience – Code0
<!-- TODO: fill this in with what you ACTUALLY did in Code0. Keep each entry to these four lines. -->

### 1. <task, e.g. Generating the Express CRUD routes>
- **What I asked Code0:** 
- **How it helped:** 
- **What I verified myself:** 
- **Outcome:** 

### 2. <task>
(same four lines)

### 3. <task>
(same four lines)

## Known limitations
- No authentication: all expenses are shared in one list
- Currency is fixed to INR in the UI
- No pagination (fine for small personal data sets)
- No frontend tests; the main workflows were tested manually (add, edit, delete, filter, validation errors, server offline)
