# API Design Demo

A secure, well-structured Node.js REST API demonstrating best practices for a `POST /login` endpoint.

## Features

- **Clean Architecture**: Separation of concerns (Controllers, Services, Routes, Models).
- **Security**:
  - `helmet` for HTTP headers.
  - `cors` for Cross-Origin Resource Sharing.
  - `express-rate-limit` to prevent brute-force attacks.
  - `bcryptjs` for secure password hashing.
  - `jsonwebtoken` (JWT) for authentication.
- **Validation**: Request validation using `zod`.
- **Error Handling**: Centralized global error handling.

## Structure

```
api-design-demo/
├── src/
│   ├── config/         # Environment variables and config
│   ├── controllers/    # Handle HTTP requests
│   ├── middleware/     # Express middleware (Auth, Validation, Errors)
│   ├── routes/         # API Route definitions
│   ├── services/       # Business logic
│   ├── utils/          # Utility classes (AppError)
│   ├── validations/    # Zod schemas
│   ├── app.js          # Express app setup
│   └── server.js       # Entry point
├── .env.example
├── package.json
└── README.md
```

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    Copy `.env.example` to `.env` (or create one):
    ```env
    PORT=3000
    NODE_ENV=development
    JWT_SECRET=your_super_secret_key
    JWT_EXPIRES_IN=1h
    ```

3.  **Run Server**
    ```bash
    npm start
    ```

## API Endpoints

### POST /api/v1/auth/login

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "1",
      "email": "user@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsIn..."
  }
}
```

**Response (400 Bad Request):**
```json
{
  "status": "fail",
  "message": "Validation Error: Invalid email address"
}
```

**Response (401 Unauthorized):**
```json
{
  "status": "fail",
  "message": "Incorrect email or password"
}
```
