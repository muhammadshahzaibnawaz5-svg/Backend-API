# Project Name
DecodeLabs Internship - Project 2
Backend API Development

## Project Overview

This project is the second internship assignment from DecodeLabs.

The objective is to build a simple REST API backend that demonstrates fundamental backend development concepts without focusing on frontend UI.

The backend should expose API endpoints, process client requests, validate incoming data, and return structured JSON responses.

The purpose of this project is to understand how frontend applications communicate with servers using HTTP APIs.

---

# Primary Goal

Build a clean, modular, and scalable REST API using Node.js and Express.js.

The application should:

- Receive requests from clients
- Process business logic
- Validate user input
- Return JSON responses
- Handle errors properly

No frontend is required unless needed for API testing.

---

# Tech Stack

- Node.js
- Express.js
- JavaScript (ES6)
- JSON
- Postman (API Testing)
- Nodemon (Development)

---

# Project Objectives

Implement the following backend concepts:

- REST API
- GET endpoints
- POST endpoints
- Request handling
- Response handling
- Input validation
- HTTP status codes
- Error handling
- Modular project structure

---

# Expected Folder Structure

```
project/
│
├── server.js
├── package.json
├── ABOUT.md
│
├── routes/
│     └── api.js
│
├── controllers/
│     └── apiController.js
│
├── middleware/
│     └── validation.js
│
├── data/
│     └── data.json
│
└── utils/
      └── helpers.js
```

The exact structure may evolve, but code should remain organized and modular.

---

# API Requirements

The backend must expose REST endpoints.

Example:

GET /

Returns API status.

Example response

```json
{
  "success": true,
  "message": "API is running"
}
```

---

GET /items

Returns all stored items.

---

GET /items/:id

Returns a single item.

---

POST /items

Accepts JSON data.

Example request

```json
{
  "name": "Sample Item"
}
```

Example response

```json
{
  "success": true,
  "message": "Item created successfully"
}
```

---

# Input Validation

Validate every incoming request.

Examples:

- Required fields
- Empty values
- Invalid data types
- Invalid IDs

Return appropriate validation errors.

Example

```json
{
  "success": false,
  "message": "Name is required."
}
```

---

# HTTP Status Codes

Use proper HTTP status codes.

- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

Do not always return 200.

---

# Error Handling

Every endpoint should gracefully handle errors.

Never crash the server because of invalid user input.

Return consistent JSON responses.

Example

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

# Response Format

Always return JSON.

Success

```json
{
  "success": true,
  "data": {}
}
```

Failure

```json
{
  "success": false,
  "message": "Error description"
}
```

Keep response formats consistent across all endpoints.

---

# Coding Standards

- Write clean code.
- Keep functions small.
- Separate routes and business logic.
- Avoid duplicate code.
- Use meaningful variable names.
- Add comments only where necessary.
- Follow REST API conventions.

---

# AI Instructions

When generating code:

- Prioritize readability.
- Keep files modular.
- Do not place all logic inside `server.js`.
- Create reusable functions where appropriate.
- Use async/await when needed.
- Return structured JSON responses.
- Validate all incoming data.
- Handle errors properly.
- Follow Express.js best practices.

Avoid unnecessary complexity.

The project is intended for learning backend fundamentals while maintaining production-style code organization.

---

# Project Success Criteria

The project is considered complete when:

- Server starts successfully.
- API endpoints work correctly.
- GET requests return data.
- POST requests accept data.
- Validation is implemented.
- Errors are handled correctly.
- Responses are returned as JSON.
- Codebase is clean, modular, and maintainable.
