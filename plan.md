# Implementation Plan: DecodeLabs Backend API

## Project Setup
- `npm init -y`
- Install `express`, `nodemon` (dev)
- Folder structure: `routes/`, `controllers/`, `middleware/`, `data/`, `utils/`

## Phase 1 — Utils (`utils/helpers.js`)
- `successResponse(res, data, message, statusCode = 200)`
- `errorResponse(res, message, statusCode = 500)`
- Consistent JSON envelope: `{ success, data, message }`

## Phase 2 — Data Layer (`data/`)
- `data.json` — seed with 3 sample items (id, name, createdAt)
- `data/store.js` — in-memory CRUD: `getAll()`, `getById(id)`, `create(name)`

## Phase 3 — Controllers (`controllers/apiController.js`)
- `getStatus` → `GET /api`
- `getItems` → `GET /api/items` (200)
- `getItemById` → `GET /api/items/:id` (200 | 404)
- `createItem` → `POST /api/items` (201)
- All wrapped in try/catch

## Phase 4 — Middleware (`middleware/validation.js`)
- `validateCreateItem` — checks `name` required, non-empty, string type
- Returns 400 with descriptive message on failure

## Phase 5 — Routes (`routes/api.js`)
```
GET  /api              → getStatus
GET  /api/items        → getItems
GET  /api/items/:id    → getItemById
POST /api/items        → validateCreateItem, createItem
```

## Phase 6 — Entry Point (`server.js`)
- Express app with `express.json()`
- Mount routes at `/api`
- Global error-handling middleware (500)
- Listen on port 3000

## Phase 7 — Config
- `package.json` scripts: `start: node server.js`, `dev: nodemon server.js`
- `.gitignore`: `node_modules/`

## Phase 8 — Smoke Test
- `GET /api` → 200
- `GET /api/items` → 200 + array
- `GET /api/items/1` → 200 | `GET /api/items/999` → 404
- `POST /api/items` (valid) → 201
- `POST /api/items` (missing name) → 400
