# Travel Log Application

A full-stack travel blog application where users can log their travel experiences and plan future journeys.

## Features

- User authentication (login/register)
- Create, read, update, and delete travel logs
- Create, read, update, and delete journey plans
- Secure password hashing
- JWT-based authentication

## Tech Stack

- Frontend: React
- Backend: Node.js, Express
- Database: MySQL
- Authentication: JWT, bcrypt

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Database Setup

1. Create a MySQL database named `travel_log`
2. Import the schema from `backend/config/schema.sql`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user

### Travel Logs
- GET `/api/travel-logs` - Get all travel logs
- POST `/api/travel-logs` - Create a new travel log
- PUT `/api/travel-logs/:id` - Update a travel log
- DELETE `/api/travel-logs/:id` - Delete a travel log

### Journey Plans
- GET `/api/journey-plans` - Get all journey plans
- POST `/api/journey-plans` - Create a new journey plan
- PUT `/api/journey-plans/:id` - Update a journey plan
- DELETE `/api/journey-plans/:id` - Delete a journey plan

## Security

- All routes except login and register are protected with JWT authentication
- Passwords are hashed using bcrypt
- User data is validated before storage 