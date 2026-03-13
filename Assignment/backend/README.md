# Secure REST API Backend

A production-ready REST API built with Node.js and Express featuring JWT authentication, role-based access control, and scalable architecture.

## Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas connection string)

### Installation

```bash
cd backend
npm install
```

### Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your MongoDB URI and JWT secret:
```
MONGODB_URI=mongodb://localhost:27017/secure-api
JWT_SECRET=your_secret_key_here
```

### Running the Server

Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication

**Register**
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGc..."
  }
}
```

### Tasks (Requires JWT Token)

**Create Task**
```
POST /api/tasks/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish API development",
  "priority": "high"
}
```

**Get All Tasks**
```
GET /api/tasks/v1/tasks
Authorization: Bearer <token>
```

**Get Single Task**
```
GET /api/tasks/v1/tasks/{id}
Authorization: Bearer <token>
```

**Update Task**
```
PUT /api/tasks/v1/tasks/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "status": "in-progress"
}
```

**Delete Task**
```
DELETE /api/tasks/v1/tasks/{id}
Authorization: Bearer <token>
```

### Admin Routes

**Get All Tasks** (Admin only)
```
GET /api/tasks/v1/admin/tasks
Authorization: Bearer <admin_token>
```

## Security Features

- **Password Hashing**: bcryptjs with 10 salt rounds
- **JWT Authentication**: Secure token-based auth with configurable expiry
- **Input Validation**: Express-validator for all inputs
- **Input Sanitization**: Basic XSS prevention
- **Role-Based Access Control**: User and admin roles
- **CORS**: Cross-Origin Resource Sharing enabled
- **Ownership Verification**: Users can only access their own tasks

## Database Schema

### User Collection
```
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```
{
  title: String,
  description: String,
  status: String (pending/in-progress/completed),
  priority: String (low/medium/high),
  userId: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

## Scalability Considerations

### Current Implementation
- Stateless API design for horizontal scaling
- Database indexing on frequently queried fields
- Modular architecture for easy feature addition
- Input validation at route level

### Future Improvements
1. **Caching**: Implement Redis for token blacklisting and task caching
2. **Load Balancing**: Use nginx/HAProxy for distributing requests
3. **Microservices**: Split auth and task services into separate services
4. **Message Queue**: Implement message queue (RabbitMQ/Kafka) for async operations
5. **API Gateway**: Kong/Traefik for request routing and rate limiting
6. **Monitoring**: ELK stack or similar for logging and monitoring
7. **Containerization**: Docker for consistent deployment across environments

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [{ "field": "email", "message": "Invalid format" }]
}
```

## API Versioning

The API supports versioning through URL paths:
- `/api/tasks/v1/...` - Current version

This allows backward compatibility when introducing breaking changes.

## Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **500**: Server Error

## Testing with Postman

1. Export the Swagger spec from `/api/docs`
2. Import into Postman
3. Set `{{baseUrl}}` variable to `http://localhost:5000/api`
4. Test endpoints with sample data

## Deployment

To deploy:
1. Use Docker for containerization
2. Set environment variables on production server
3. Use MongoDB Atlas for managed database
4. Deploy to AWS, GCP, Azure, or Heroku
5. Configure environment-specific security settings
