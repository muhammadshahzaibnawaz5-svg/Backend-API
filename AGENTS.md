# AGENTS.md — Backend API

This repo implements a simple REST API (Node.js + Express) for the DecodeLabs internship. No code exists yet — follow the plan in `plan.md`. Below are the key constraints an agent needs.

## Folder layout (per plan)

```
server.js              entry point
routes/api.js          route definitions
controllers/apiController.js  route handlers
middleware/validation.js      input validation
data/data.json         seed data (3 items: id, name, createdAt)
data/store.js          in-memory CRUD
utils/helpers.js       successResponse / errorResponse helpers
```

## API contract

All routes are mounted at `/api`. JSON envelope: `{ success: bool, data?, message? }`.

| Method | Path             | Status        |
|--------|------------------|---------------|
| GET    | /api             | 200           |
| GET    | /api/items       | 200           |
| GET    | /api/items/:id   | 200 \| 404    |
| POST   | /api/items       | 201 (valid), 400 (invalid) |

## Implementation phases (from plan.md)

1. **Utils** — `successResponse`, `errorResponse` helpers with consistent JSON envelope
2. **Data** — seed `data.json` (3 items), in-memory CRUD in `store.js` (`getAll`, `getById`, `create`)
3. **Controllers** — `getStatus`, `getItems`, `getItemById`, `createItem` (all try/catch)
4. **Middleware** — `validateCreateItem` checks `name` is required, non-empty, string
5. **Routes** — wire routes to controllers (and middleware for POST)
6. **Entry point** — `server.js`: `express.json()`, mount routes at `/api`, global error handler (500), port 3000
7. **Config** — `package.json` scripts: `start: node server.js`, `dev: nodemon server.js`; `.gitignore`: `node_modules/`
8. **Smoke test** — manual curl/Postman verification of all endpoints

## Conventions

- **No frontend** — this is API-only
- **Do not put logic in server.js** — use modular files per the layout
- **HTTP status codes**: 200, 201, 400, 404, 500 (never always-200)
- **Response envelope**: `{ success, data, message }` — success `{ success: true, data: {...} }`, failure `{ success: false, message: "..." }`
- **Validation**: every incoming request must validate required fields, empty values, data types, and invalid IDs
- **Error handling**: never crash the server on bad input; consistent JSON on every path
- **Postman** is the testing tool (no test framework specified)
