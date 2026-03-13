# Frontend - React Task Manager UI

A modern React 18 frontend for the Secure REST API using Vite as the build tool.

## Features

- User registration and login with form validation
- JWT token management (stored in localStorage)
- Create, read, update, and delete tasks
- Edit modal for task management
- Task status and priority visualization
- Responsive design (desktop and mobile)
- Real-time error and success messaging
- Component-based architecture with React hooks
- Axios for API requests with automatic token injection

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Auth.jsx              # Login/Register component
│   │   ├── Dashboard.jsx         # Main dashboard layout
│   │   ├── CreateTask.jsx        # Task creation form
│   │   ├── TaskList.jsx          # Task list display
│   │   └── EditModal.jsx         # Task edit modal
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Global styles
│   ├── api.js                    # API client with axios
│   └── main.jsx                  # Entry point
├── index.html                    # HTML entry
├── package.json
├── vite.config.js
├── nginx.conf                    # Nginx configuration for production
├── Dockerfile                    # Docker image for containerized deployment
└── README.md                     # This file
```

## Setup

### Local Development

```bash
cd frontend

# Install dependencies
npm install

# Start dev server (runs on http://localhost:3000)
npm run dev
```

### Production Build

```bash
npm run build
```

This creates an optimized build in the `dist/` directory ready for deployment.

### Running with Docker

```bash
docker build -t task-manager-frontend .
docker run -p 3000:80 task-manager-frontend
```

Visit `http://localhost:3000`

## Dependencies

- **react**: UI library
- **react-dom**: React DOM rendering
- **axios**: HTTP client with auto token injection
- **vite**: Ultra-fast build tool and dev server

## Environment Variables

Create a `.env` file for customizing the API endpoint:

```env
VITE_API_URL=http://localhost:5000/api
```

For production Docker deployment, this is handled in the nginx proxy configuration.

## API Integration

The frontend communicates with the backend API at `/api/` (proxied by Nginx in production):

- **POST** `/auth/register` - User registration
- **POST** `/auth/login` - User login
- **GET** `/user/v1/me` - Current user info
- **POST** `/tasks/v1/tasks` - Create task
- **GET** `/tasks/v1/tasks` - Get all user tasks
- **GET** `/tasks/v1/tasks/:id` - Get single task
- **PUT** `/tasks/v1/tasks/:id` - Update task
- **DELETE** `/tasks/v1/tasks/:id` - Delete task

See [API Documentation](../API_DOCUMENTATION.md) for full API reference.

## API Integration

The frontend communicates with the backend API:

```
API_BASE_URL = http://localhost:5000/api
```

### Endpoints Used

1. **POST** `/auth/register` - Register new user
2. **POST** `/auth/login` - Login user
3. **GET** `/tasks/v1/tasks` - Get user's tasks
4. **POST** `/tasks/v1/tasks` - Create new task
5. **GET** `/tasks/v1/tasks/{id}` - Get single task
6. **PUT** `/tasks/v1/tasks/{id}` - Update task
7. **DELETE** `/tasks/v1/tasks/{id}` - Delete task

## Architecture

**Components:**
- **Auth Section**: Login/Register forms
- **Dashboard**: Task list and creation form
- **Edit Modal**: Task editing interface

**Data Flow:**
1. User logs in → JWT token stored in localStorage
2. Frontend sends token in `Authorization: Bearer <token>` header
3. API validates token and returns user data
4. Frontend displays protected dashboard

## Security Features

- **Token Storage**: JWT stored in localStorage
- **Token Expiry**: Handled by backend (default 7 days)
- **CORS**: Enabled for localhost:5000
- **XSS Prevention**: HTML entity escaping in task rendering
- **Input Validation**: Basic client-side validation

## Testing Credentials

### Test User
```
Email: test@example.com
Password: password123
```

Register a new account for testing.

## File Structure

```
frontend/
├── index.html       # Main page structure
├── styles.css       # Styling and responsive layout
├── app.js           # API integration and logic
└── README.md        # This file
```

## Responsive Design

- **Desktop**: Side-by-side layout (create form + task list)
- **Tablet**: Stacked layout with adjusted spacing
- **Mobile**: Full-width single column layout

## Error Handling

API errors are displayed as toast notifications:
- Success messages (green) appear for 4 seconds
- Error messages (red) appear for 4 seconds
- User can close manually

## Future Enhancements

1. Dark mode toggle
2. Task filtering and sorting
3. Task categories/tags
4. Due dates and reminders
5. Offline mode with sync
6. Progressive Web App (PWA)
7. Task search functionality
8. Drag and drop task management
