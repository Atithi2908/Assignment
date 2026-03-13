# API Documentation

Complete API reference for Secure REST API with JWT Authentication & Role-Based Access Control.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

The JWT token is obtained after successful login or registration and expires based on `JWT_EXPIRE` (default: 7 days).

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Endpoints

### Authentication

#### Register User
Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Validation:**
- `name`: Required, minimum 2 characters
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Cases:**
- `400`: Email already registered
- `400`: Validation error (missing fields, invalid format)
- `500`: Server error

---

#### Login User
Authenticate and get JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Cases:**
- `400`: Missing email or password
- `401`: Invalid credentials
- `500`: Server error

---

#### Get Current User
Retrieve authenticated user's profile.

**Endpoint:** `GET /user/v1/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error Cases:**
- `401`: No token provided
- `401`: Invalid token
- `500`: Server error

---

### Tasks (User & Admin)

#### Create Task
Create a new task for the authenticated user.

**Endpoint:** `POST /tasks/v1/tasks`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete API documentation",
  "description": "Write comprehensive API docs",
  "priority": "high"
}
```

**Validation:**
- `title`: Required, max 100 characters
- `description`: Optional, max 500 characters
- `priority`: Optional, enum: `low`, `medium`, `high` (default: `medium`)

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete API documentation",
    "description": "Write comprehensive API docs",
    "status": "pending",
    "priority": "high",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-03-13T10:30:00.000Z",
    "updatedAt": "2024-03-13T10:30:00.000Z"
  }
}
```

**Error Cases:**
- `400`: Title is required
- `400`: Validation error
- `401`: No token/Invalid token
- `500`: Server error

---

#### Get All User Tasks
Retrieve all tasks for the authenticated user.

**Endpoint:** `GET /tasks/v1/tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:** None

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Complete API documentation",
      "description": "Write comprehensive API docs",
      "status": "pending",
      "priority": "high",
      "userId": "507f1f77bcf86cd799439011",
      "createdAt": "2024-03-13T10:30:00.000Z",
      "updatedAt": "2024-03-13T10:30:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "title": "Review code",
      "description": null,
      "status": "in-progress",
      "priority": "medium",
      "userId": "507f1f77bcf86cd799439011",
      "createdAt": "2024-03-13T09:00:00.000Z",
      "updatedAt": "2024-03-13T10:00:00.000Z"
    }
  ]
}
```

**Error Cases:**
- `401`: No token/Invalid token
- `500`: Server error

---

#### Get Single Task
Retrieve a specific task by ID.

**Endpoint:** `GET /tasks/v1/tasks/{id}`

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
- `id`: Task ObjectId (from MongoDB)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete API documentation",
    "description": "Write comprehensive API docs",
    "status": "pending",
    "priority": "high",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-03-13T10:30:00.000Z",
    "updatedAt": "2024-03-13T10:30:00.000Z"
  }
}
```

**Error Cases:**
- `401`: No token/Invalid token
- `403`: Not authorized to access this task (unless admin)
- `404`: Task not found
- `500`: Server error

---

#### Update Task
Modify an existing task.

**Endpoint:** `PUT /tasks/v1/tasks/{id}`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Path Parameters:**
- `id`: Task ObjectId

**Request Body:** (All fields optional)
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "in-progress",
  "priority": "high"
}
```

**Validation:**
- `title`: Max 100 characters
- `description`: Max 500 characters
- `status`: enum: `pending`, `in-progress`, `completed`
- `priority`: enum: `low`, `medium`, `high`

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Updated title",
    "description": "Updated description",
    "status": "in-progress",
    "priority": "high",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-03-13T10:30:00.000Z",
    "updatedAt": "2024-03-13T11:00:00.000Z"
  }
}
```

**Error Cases:**
- `400`: Validation error
- `401`: No token/Invalid token
- `403`: Not authorized to update this task
- `404`: Task not found
- `500`: Server error

---

#### Delete Task
Remove a task.

**Endpoint:** `DELETE /tasks/v1/tasks/{id}`

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
- `id`: Task ObjectId

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Error Cases:**
- `401`: No token/Invalid token
- `403`: Not authorized to delete this task
- `404`: Task not found
- `500`: Server error

---

### Admin Routes

#### Get All Tasks (Admin Only)
Retrieve all tasks in the system with user information.

**Endpoint:** `GET /tasks/v1/admin/tasks`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Role Requirement:** `admin`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Complete API documentation",
      "status": "pending",
      "priority": "high",
      "userId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-03-13T10:30:00.000Z",
      "updatedAt": "2024-03-13T10:30:00.000Z"
    }
  ]
}
```

**Error Cases:**
- `401`: No token/Invalid token
- `403`: Access denied (insufficient permissions)
- `500`: Server error

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Successful GET, PUT |
| 201 | Created - Successful POST |
| 400 | Bad Request - Validation error |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

---

## Rate Limiting

Currently: Not implemented (for production, add rate limiting middleware)

## CORS

CORS is enabled for all origins. For production:
```javascript
cors({ origin: 'https://yourdomain.com' })
```

## API Versioning

API endpoints use URL path versioning (`/v1/...`), allowing backward compatibility when introducing breaking changes.

**Current Version:** v1

---

## Examples

### Complete Workflow

1. **Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "secure123"
  }'
```

2. **Create Task**
```bash
curl -X POST http://localhost:5000/api/tasks/v1/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "priority": "high"
  }'
```

3. **Update Task**
```bash
curl -X PUT http://localhost:5000/api/tasks/v1/tasks/<task_id> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'
```

4. **Delete Task**
```bash
curl -X DELETE http://localhost:5000/api/tasks/v1/tasks/<task_id> \
  -H "Authorization: Bearer <token>"
```

---

## Security Considerations

1. **JWT Token**: Never share or log tokens
2. **Password**: Always hash with bcrypt (done server-side)
3. **HTTPS**: Use in production to protect tokens
4. **Token Expiry**: Tokens expire after 7 days by default
5. **CORS**: Configure for production domain only
6. **Input Validation**: All inputs validated and sanitized
7. **Authorization**: Verify ownership before returning/modifying resources

---

## Troubleshooting

### "Token is not valid"
- Token expired (login again)
- Token corrupted/modified
- Wrong JWT_SECRET environment variable

### "Access denied. Insufficient permissions"
- Trying to access admin endpoint with non-admin user
- Only admins can access `/tasks/v1/admin/tasks`

### "Not authorized to access this task"
- Trying to access/modify another user's task
- Only task owner or admin can modify

### MongoDB Connection Error
- MongoDB service not running
- Wrong MONGODB_URI in .env
- Network connection issue

---

## Postman Collection

Import the Swagger JSON from `/api/docs` into Postman for easy API testing with pre-configured endpoints.
