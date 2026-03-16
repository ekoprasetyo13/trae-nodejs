# Sample Node.js API (SQLite + JWT + Swagger)

A minimal sample REST API built with Node.js (Express) and SQLite.

Features:
- 10 public (no-auth) GET APIs
- Authentication (JWT Bearer)
- 5 protected APIs (require JWT)
- Standard response format: `code`, `status`, `message` (and optional `data`)
- Sample error APIs: 400, 401, 403, 404, 405, 408, 500, 503, 504
- Swagger UI at `/docs-api`

## Tech Stack

- Node.js + Express
- SQLite (`sqlite3` + `sqlite`)
- JWT (`jsonwebtoken`)
- Password hashing (`bcryptjs`)
- Swagger (`swagger-ui-express`, `swagger-jsdoc`)
- OpenTelemetry (OTLP gRPC exporter)

## Installation

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment

Create `.env` in the project root:

```env
PORT=3001
JWT_SECRET=supersecretkey
DB_FILE=database.sqlite
OTEL_SERVICE_NAME=trae-nodejs-api
OTEL_EXPORTER_OTLP_ENDPOINT=http://172.15.3.56:4317
```

### 3) Seed the database

This creates tables and inserts sample data (10 public samples + 1 default user + 5 secret samples).

```bash
npm run seed
```

Default user created by seed:
- username: `testuser`
- password: `password123`

### 4) Run the server

```bash
npm start
```

Server will run on:
- API base: `http://localhost:3001`
- Swagger UI: `http://localhost:3001/docs-api`

Optional dev mode (Node watch):

```bash
npm run dev
```

## Standard Response Format

All endpoints return JSON in this format:

```json
{
  "code": 200,
  "status": "success",
  "message": "All samples retrieved",
  "data": []
}
```

For errors:

```json
{
  "code": 401,
  "status": "error",
  "message": "Authorization token required"
}
```

## Authentication

### Register

`POST /api/auth/register`

Body:

```json
{
  "username": "myuser",
  "password": "mypassword"
}
```

### Login

`POST /api/auth/login`

Body:

```json
{
  "username": "testuser",
  "password": "password123"
}
```

Response includes a JWT token:

```json
{
  "code": 200,
  "status": "success",
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOi..."
  }
}
```

Use it in requests:

```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:3001/api/protected/profile
```

## API Endpoints

### Public (No Auth) — 10 sample GET APIs

Base: `/api/public`

- `GET /all` — get all sample items
- `GET /fruits` — items where `type = Fruit`
- `GET /vegetables` — items where `type = Vegetable`
- `GET /snacks` — items where `type = Snack`
- `GET /drinks` — items where `type = Drink`
- `GET /desserts` — items where `type = Dessert`
- `GET /search?q=...` — search by `name` (LIKE)
- `GET /random` — random item
- `GET /count` — total count
- `GET /types` — distinct types

Example:

```bash
curl http://localhost:3001/api/public/all
```

### Protected (JWT Required) — 5 sample APIs

Base: `/api/protected`

- `GET /secrets` — get all secret samples
- `GET /profile` — current user profile (from token)
- `GET /my-secrets` — secrets owned by the current user
- `GET /secret/:id` — secret by id
- `GET /stats` — secret statistics

Example:

```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:3001/api/protected/stats
```

### Error Sample APIs

Base: `/api/errors`

- `GET /400`
- `GET /401`
- `GET /403`
- `GET /404`
- `GET /405`
- `GET /408`
- `GET /500`
- `GET /503`
- `GET /504`

Example:

```bash
curl http://localhost:3001/api/errors/400
```

## Swagger Documentation

Open Swagger UI:

- `GET /docs-api` → `http://localhost:3001/docs-api`

You can also try the APIs directly from the Swagger page.

## OpenTelemetry

This project sends traces to an OTLP gRPC collector.

### Configuration

Set these env vars (already included in `.env`):

- `OTEL_EXPORTER_OTLP_ENDPOINT` (default: `http://172.15.1.100:4317`)
- `OTEL_SERVICE_NAME` (default: `sample-nodejs-api`)
- `OTEL_SERVICE_VERSION` (optional)

### How it works

OpenTelemetry is bootstrapped before the server starts via Node’s `--import` flag:

- Start script loads: `src/otel.js`
- Then starts: `src/index.js`

### Run

```bash
npm start
```
c