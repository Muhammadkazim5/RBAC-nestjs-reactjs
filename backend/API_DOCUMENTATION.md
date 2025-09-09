# Role-Based Authentication System API Documentation

This NestJS application provides a comprehensive role-based authentication system with JWT tokens and role-based access control.

## Features

- User registration and authentication
- JWT-based authentication
- Role-based access control (Admin, User, Moderator)
- User management with role assignment
- Role management
- Password hashing with bcrypt
- Input validation with class-validator

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_NAME=role_base_auth

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=1d

# Application Configuration
NODE_ENV=development
PORT=3000
```

## API Endpoints

### Authentication

#### POST /auth/register
Register a new user (automatically assigns USER role)

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "access_token": "jwt_token_here",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "roles": ["user"]
  }
}
```

#### POST /auth/login
Login with email and password

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "jwt_token_here",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "roles": ["user"]
  }
}
```

#### GET /auth/profile
Get current user profile (requires authentication)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### Users

#### GET /users
Get all users (requires ADMIN or MODERATOR role)

#### GET /users/profile
Get current user profile (requires authentication)

#### GET /users/:id
Get user by ID (requires ADMIN or MODERATOR role)

#### POST /users
Create new user (requires ADMIN role)

#### PATCH /users/profile
Update current user profile (requires authentication)

#### PATCH /users/:id
Update user by ID (requires ADMIN role)

#### POST /users/assign-roles
Assign roles to user (requires ADMIN role)

**Request Body:**
```json
{
  "userId": 1,
  "roleIds": [1, 2]
}
```

#### DELETE /users/:id/roles
Remove roles from user (requires ADMIN role)

**Request Body:**
```json
{
  "roleIds": [1, 2]
}
```

#### DELETE /users/:id
Delete user (requires ADMIN role)

### Roles

#### GET /roles
Get all roles (requires ADMIN or MODERATOR role)

#### GET /roles/:id
Get role by ID (requires ADMIN or MODERATOR role)

#### POST /roles
Create new role (requires ADMIN role)

**Request Body:**
```json
{
  "name": "admin",
  "description": "Administrator role"
}
```

#### PATCH /roles/:id
Update role (requires ADMIN role)

#### DELETE /roles/:id
Delete role (requires ADMIN role)

## Roles

The system comes with three predefined roles:

1. **ADMIN** - Full access to all resources
2. **USER** - Basic user access
3. **MODERATOR** - Limited administrative access

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Role-Based Access Control

- **ADMIN**: Can access all endpoints
- **MODERATOR**: Can view users and roles, but cannot modify them
- **USER**: Can only access their own profile and public endpoints

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up your database and environment variables

3. Start the application:
```bash
npm run start:dev
```

4. The application will automatically seed the default roles on startup

## Testing the API

You can test the API using tools like Postman or curl:

1. Register a new user
2. Login to get a JWT token
3. Use the token to access protected endpoints

Example with curl:

```bash
# Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get profile (replace TOKEN with actual JWT token)
curl -X GET http://localhost:3000/auth/profile \
  -H "Authorization: Bearer TOKEN"
```
