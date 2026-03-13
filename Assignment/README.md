# Secure REST API with JWT Authentication & RBAC

A production-ready backend solution featuring secure JWT-based authentication, role-based access control, and a functional frontend UI. Built for scalability and security best practices.

## Project Overview

This project implements a complete task management system with:
- **Backend**: Express.js REST API with Sequelize ORM
- **Database**: Neon PostgreSQL (serverless, no local DB needed)
- **Frontend**: React 18 with Vite build tool
- **Security**: JWT authentication, password hashing, input validation
- **Containerization**: Docker & Docker Compose for easy deployment
- **Scalability**: Modular architecture, database indexing, API versioning, separated validation logic

## Project Structure

```
Assignment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # PostgreSQL/Sequelize connection
│   │   ├── models/
│   │   │   ├── User.js              # User model with auth hooks
│   │   │   └── Task.js              # Task model with relationships
│   │   ├── routes/
│   │   │   ├── authRoutes.js        # Register/Login
│   │   │   ├── taskRoutes.js        # CRUD + Admin routes
│   │   │   └── userRoutes.js        # User profile
│   │   ├── controllers/
│   │   │   ├── authController.js    # Auth logic
│   │   │   └── taskController.js    # Task logic
│   │   ├── validation/
│   │   │   ├── authValidation.js    # Auth validation rules
│   │   │   └── taskValidation.js    # Task validation rules
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT verification & RBAC
│   │   │   └── validation.js        # Validation error handling
│   │   ├── utils/
│   │   │   └── helpers.js           # Token generation, sanitization
│   │   ├── app.js                   # Express setup
│   │   └── server.js                # Server entry point
│   ├── Dockerfile                    # Docker image for backend
│   ├── .dockerignore                 # Docker build excludes
│   ├── package.json
│   ├── .env                          # Environment variables
│   ├── .env.example                  # Example env
│   └── README.md                     # Backend docs
├── frontend/
│   ├── index.html                    # Main UI
│   ├── app.js                        # API integration
│   ├── styles.css                    # Clean styling
│   ├── Dockerfile                    # Docker image for frontend
│   ├── nginx.conf                    # Nginx configuration
│   ├── .dockerignore                 # Docker build excludes
│   └── README.md                     # Frontend docs
├── docker-compose.yml                # Docker Compose orchestration
└── API_DOCUMENTATION.md              # Complete API reference
```

## Quick Start

### Option 1: Using Docker (Recommended)

**Prerequisites:**
- Docker & Docker Compose installed
- Neon PostgreSQL account with connection string

**Setup:**
```bash
# Clone/navigate to project
cd Assignment

# Create .env file
cp backend/.env.example backend/.env
# Update .env with your Neon connection string:
# DATABASE_URL=postgresql://user:password@host/dbname

# Start all services
docker-compose up -d

# Services will be available at:
# - Backend API:   http://localhost:5000
# - Frontend:      http://localhost:3000
```

**View logs:**
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f api
```

**Stop services:**
```bash
docker-compose down
```

### Option 2: Local Development (Manual Setup)

**Prerequisites:**
- Node.js (v18+)
- Neon PostgreSQL account with connection string

**Backend Setup:**
```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your Neon database connection:
# DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
# JWT_SECRET=your_secret_key

# Get your Neon connection string from: https://console.neon.tech/

# Start server
npm run dev           # Development with nodemon
npm start            # Production
```

Server runs on `http://localhost:5000`

**Frontend Setup:**
```bash
cd frontend

# Option A: Direct file access
open index.html

# Option B: Local HTTP server
python -m http.server 8080
# Visit http://localhost:8080
```

## Core Features

### Backend (Express.js + PostgreSQL)

✅ **Authentication**
- User registration with validation (moved to separate validation module)
- Secure login with password hashing (bcrypt)
- JWT token generation (7-day expiry)
- Token verification middleware

✅ **Role-Based Access Control**
- User role: Can manage only own tasks
- Admin role: Can view all tasks
- Middleware-based permission checks

✅ **CRUD Operations**
- Create tasks with title, description, priority
- Read tasks with filtering by user
- Update task status, priority, metadata
- Delete tasks with ownership verification
- Admin endpoint for viewing all tasks

✅ **API Features**
- Version 1 endpoints (`/v1/...`)
- Comprehensive error handling
- Input validation (separated into validation modules)
- Input sanitization (XSS prevention)
- Request logging potential

✅ **Database**
- PostgreSQL with Sequelize ORM
- User table with UUID primary key
- Task table with foreign key relationships
- Proper indexes for performance
- Automatic timestamp tracking

### Frontend (Vanilla JS)

✅ **User Interface**
- Clean, minimal design (no heavy frameworks)
- Auth form (register/login toggle)
- Dashboard with protected access
- Task management (create, edit, delete)
- Task status and priority visualization

✅ **Features**
- JWT token storage in localStorage
- Real-time task list updates
- Edit modal for task management
- Error/success message notifications
- XSS protection via HTML escaping
- Responsive design (mobile-friendly)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get token
- `GET /api/user/v1/me` - Get current user

### Tasks (User)
- `POST /api/tasks/v1/tasks` - Create task
- `GET /api/tasks/v1/tasks` - Get user's tasks
- `GET /api/tasks/v1/tasks/{id}` - Get single task
- `PUT /api/tasks/v1/tasks/{id}` - Update task
- `DELETE /api/tasks/v1/tasks/{id}` - Delete task

### Admin
- `GET /api/tasks/v1/admin/tasks` - Get all tasks with user info

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for detailed endpoint documentation.

## Security Features

1. **Password Security**: bcryptjs with 10 salt rounds
2. **JWT Authentication**: Stateless token-based auth
3. **Input Validation**: Express-validator on all inputs
4. **Input Sanitization**: XSS prevention via character escaping
5. **CORS**: Enabled with proper headers
6. **Ownership Verification**: Users access only own data
7. **Role-Based Authorization**: Middleware enforces permissions
8. **Error Messages**: Generic messages prevent info leakage

## Testing

### Using Postman
1. Import `postman_collection.json`
2. Set `baseUrl` to `http://localhost:5000/api`
3. Register/Login to get token
4. Set `{{token}}` variable
5. Test CRUD endpoints

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'

# Create task (replace TOKEN)
curl -X POST http://localhost:5000/api/tasks/v1/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My Task","priority":"high"}'
```

### Using Frontend
1. Navigate to `http://localhost:8080` (frontend)
2. Register new account
3. Login
4. Create, edit, delete tasks

## Database Schema

### User Table
```javascript
{
  id: UUID (primary key),
  name: VARCHAR(255),
  email: VARCHAR(255) (unique, indexed),
  password: VARCHAR(255) (hashed),
  role: ENUM('user', 'admin'),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Task Table
```javascript
{
  id: UUID (primary key),
  title: VARCHAR(100),
  description: VARCHAR(500),
  status: ENUM('pending', 'in_progress', 'completed'),
  priority: ENUM('low', 'medium', 'high'),
  userId: UUID (foreign key -> User.id),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP,
  indexes: { userId, createdAt }
}
```

## Scalability Considerations

### Current Implementation
- Stateless API for horizontal scaling
- Database indexing on frequently queried fields
- Modular architecture for feature addition
- Separated validation logic for maintainability
- Comprehensive error handling middleware
- Docker containerization for easy deployment

### Production Ready Features
- Environment variable configuration
- Consistent API response format
- Comprehensive error handling
- Swagger/OpenAPI documentation
- Docker & Docker Compose support
- Postman collection for testing

### Future Improvements
- Caching layer (Redis)
- Database replication
- Load balancing
- API rate limiting
- Request/response compression
- Monitoring and logging solutions
- Database migrations system

## Environment Variables

```env
PORT=5000
NODE_ENV=development

# Neon PostgreSQL Connection URL
DATABASE_URL=postgresql://user:password@host/dbname

# JWT Configuration
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

**For Neon Database:**
Replace `DATABASE_URL` with your Neon connection string from the Neon dashboard (usually in the format: `postgresql://user:password@host.neon.tech/dbname`).

**Docker Compose Setup:**
Environment variables are automatically configured in `docker-compose.yml`. Override by setting `.env` file in project root.

## Dependencies

### Backend
- **express**: Web framework
- **sequelize**: PostgreSQL ORM
- **pg**: PostgreSQL client
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT tokens
- **dotenv**: Environment configuration
- **express-validator**: Input validation
- **cors**: Cross-origin requests

### Frontend
- Vanilla JavaScript (no dependencies)
- Fetch API for HTTP requests
- LocalStorage for token management

### DevOps
- Docker & Docker Compose for containerization
- PostgreSQL container for database
- Nginx for frontend reverse proxy

## API Documentation

- **Swagger/OpenAPI**: Available at `/api/docs`
- **Postman**: Import `postman_collection.json`
- **Full Reference**: See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

## Error Handling

Consistent error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [{"field": "email", "message": "Invalid format"}]
}
```

HTTP Status Codes:
- `200/201`: Success
- `400`: Bad request / Validation error
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not found
- `500`: Server error

## Code Quality

- Minimal comments (human-readable code names)
- Modular architecture
- Separation of concerns
- Consistent naming conventions
- Error boundary at controller level
- Input validation before processing

## Deployment

For production deployment:
1. Use environment-specific `.env` files
2. Enable HTTPS
3. Configure CORS for specific domain
4. Use MongoDB Atlas or managed database
5. Consider Docker containerization
6. Set up monitoring and logging
7. Use process manager (PM2)

## Support & Documentation

- Backend: See [backend/README.md](backend/README.md)
- Frontend: See [frontend/README.md](frontend/README.md)
- API: See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- Scalability: See [SCALABILITY.md](SCALABILITY.md)

## Future Enhancements

- Add caching layer (Redis)
- Implement request logging
- Add email verification
- Password reset functionality
- Task filtering and search
- Websocket for real-time updates
- Two-factor authentication
- Rate limiting
- API analytics
- Automated testing (Jest, Mocha)

## Repository

Push this to GitHub with clear commit history and descriptive README.

## License

MIT

---

**Assignment Completion Checklist:**
- ✅ User registration & login with JWT
- ✅ Role-based access (user vs admin)
- ✅ CRUD APIs for tasks
- ✅ API versioning (/v1/)
- ✅ Input validation & error handling
- ✅ Database schema (MongoDB)
- ✅ Basic frontend UI
- ✅ API documentation (Swagger + detailed doc)
- ✅ Security best practices
- ✅ Scalable project structure
- ✅ GitHub ready with documentation

**Time Estimate:** 2 hours setup + testing
