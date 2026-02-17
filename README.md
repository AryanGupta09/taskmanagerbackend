# Node.js Express Backend API

A scalable backend API built with Node.js, Express, MongoDB, and JWT authentication.

## Features

- JWT-based authentication (register/login)
- Password hashing with bcrypt
- User profile management
- Task CRUD operations with search/filter
- Input validation
- Error handling middleware
- MVC architecture
- MongoDB with Mongoose
- CORS enabled

## Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── userController.js     # User profile logic
│   └── taskController.js     # Task CRUD logic
├── middleware/
│   ├── auth.js               # JWT verification
│   ├── errorHandler.js       # Error handling
│   └── validator.js          # Input validation
├── models/
│   ├── User.js               # User schema
│   └── Task.js               # Task schema
├── routes/
│   ├── authRoutes.js         # Auth endpoints
│   ├── userRoutes.js         # User endpoints
│   └── taskRoutes.js         # Task endpoints
├── utils/
│   └── generateToken.js      # JWT token generator
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
├── server.js                 # Entry point
└── README.md
```

## Installation & Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the backend directory:
```bash
copy .env.example .env
```

Edit `.env` with your configuration:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/webapp_db
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Run the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### User Profile (Protected Routes)

#### Get Profile
```
GET /api/users/profile
Authorization: Bearer <token>
```

#### Update Profile
```
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "bio": "Software Developer",
  "avatar": "https://example.com/avatar.jpg"
}
```

### Tasks (Protected Routes)

#### Create Task
```
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the backend API",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-03-01"
}
```

#### Get All Tasks (with filters)
```
GET /api/tasks
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?search=project
GET /api/tasks?sortBy=dueDate&order=asc
Authorization: Bearer <token>
```

#### Get Single Task
```
GET /api/tasks/:id
Authorization: Bearer <token>
```

#### Update Task
```
PUT /api/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed"
}
```

#### Delete Task
```
DELETE /api/tasks/:id
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

## Testing with cURL or Postman

1. Register a user
2. Copy the token from the response
3. Use the token in Authorization header: `Bearer <token>`
4. Make requests to protected routes

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Protected routes middleware
- Input validation with express-validator
- MongoDB injection prevention
- CORS enabled
- Environment variables for sensitive data

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- dotenv
- cors
