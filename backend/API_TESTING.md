# API Testing Guide

## Setup

### 1. Environment Variables
Create a `.env` file in the backend directory (copy from `.env.example`):

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"
PORT=3001
JWT_SECRET="your-secret-key-change-this-in-production"
```

### 2. Database Setup
Run Prisma migrations to create the database tables:

```bash
npx prisma migrate dev --name init
```

### 3. Start the Server
```bash
npm run dev
```

---

## API Endpoints

Base URL: `http://localhost:3001`

### Public Endpoints (No Authentication Required)

#### 1. Register a New User
```bash
POST /api/users/register

Body (JSON):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (201):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-11-10T..."
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

#### 2. Login
```bash
POST /api/users/login

Body (JSON):
{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-11-10T..."
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

---

### Protected Endpoints (Require Authentication)

**Note:** All protected endpoints require an `Authorization` header with the Bearer token:
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

#### 3. Get All Users
```bash
GET /api/users

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

Response (200):
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-11-10T..."
  }
]
```

**cURL Example:**
```bash
curl -X GET http://localhost:3001/api/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

#### 4. Get User by ID
```bash
GET /api/users/:id

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

Response (200):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-11-10T..."
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3001/api/users/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

#### 5. Update User
```bash
PUT /api/users/:id

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

Body (JSON) - All fields are optional:
{
  "name": "John Updated",
  "email": "john.new@example.com",
  "password": "newPassword123"
}

Response (200):
{
  "id": 1,
  "name": "John Updated",
  "email": "john.new@example.com",
  "createdAt": "2024-11-10T..."
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:3001/api/users/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated"
  }'
```

#### 6. Delete User
```bash
DELETE /api/users/:id

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

Response (204): No Content
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:3001/api/users/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Name, email and password are required"
}
```

### 401 Unauthorized
```json
{
  "message": "Authentication token is required"
}
```
or
```json
{
  "message": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "message": "User not found"
}
```

### 409 Conflict
```json
{
  "message": "Email already exists"
}
```

### 500 Internal Server Error
```json
{
  "message": "Error creating user",
  "error": "Detailed error message"
}
```

---

## Testing Flow Example

1. **Register a user:**
```bash
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@test.com", "password": "test123"}'
```

2. **Login to get token:**
```bash
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "password": "test123"}'
```

3. **Copy the token from response and use it:**
```bash
TOKEN="paste_your_token_here"

# Get all users
curl -X GET http://localhost:3001/api/users \
  -H "Authorization: Bearer $TOKEN"
```

---

## Notes

- Passwords are automatically hashed using bcrypt before storage
- JWT tokens expire after 24 hours
- All timestamps are in ISO 8601 format
- The password field is never returned in responses (excluded in service layer)
