# Backend API

A simple REST API built with Node.js and Express.js as part of the DecodeLabs internship. It demonstrates fundamental backend development concepts including routing, request handling, input validation, error handling, and structured JSON responses.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api` | API status check |
| GET | `/api/items` | List all items |
| GET | `/api/items/:id` | Get a single item by ID |
| POST | `/api/items` | Create a new item (requires `name` in body) |

## How to Run

```bash
# Install dependencies
npm install

# Start the server
npm start
```

The server runs on `http://localhost:3000`.

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Run Tests

Start the server in one terminal, then run:

```bash
npm test
```
