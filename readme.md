# Authentication & User Management System

A simple full-stack authentication and user management application built using **React**, **Node.js**, **Express**, **Prisma**, and **MySQL**. The project focuses more on backend architecture, authentication, authorization, and API design than on UI/UX.

> **Note:** The UI is intentionally kept minimal since the primary goal of this assignment was to implement the backend logic and authentication flow.

---

# Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS

## Backend

- Node.js
- Express.js
- Prisma ORM
- MySQL
- JWT Authentication
- bcrypt

---

# Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Access Token
- Refresh Token
- Logout

---

## Authorization

Two roles are implemented:

- USER
- ADMIN

### USER

- Login
- Update own profile
- Access Dashboard
- Logout

### ADMIN

Everything a normal user can do plus:

- View all users
- Delete users
- Change user roles

---

# Project Structure

```
.
├── backend
│   ├── prisma
│   ├── src
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── routes
│   │   ├── services
│   │   └── utils
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── pages
│   │   ├── routes
│   │   ├── services
│   │   └── layouts
│   └── package.json
│
└── README.md
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

---

## Backend

Move into backend folder

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```
DATABASE_URL=""

JWT_ACCESS_SECRET=""
JWT_REFRESH_SECRET=""
PORT=5000
```

Run Prisma migration

```bash
npx prisma migrate dev
```

Generate Prisma Client

```bash
npx prisma generate
```

Start server

```bash
npm run dev
```

---

## Frontend

Move to frontend folder

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run application

```bash
npm run dev
```

---

# Authentication Flow

1. Register a new user.
2. Login using email and password.
3. Backend generates Access Token and Refresh Token.
4. Access Token is attached to protected requests.
5. Protected routes require authentication.
6. Admin routes additionally verify user role.

---

# API Endpoints

## Authentication

```
POST    /register
POST    /login
POST    /logout
POST    /refresh-token
```

---

## Profile

```
GET     /profile
PATCH   /profile
```

---

## Users

```
GET     /users
DELETE  /users/:id
PATCH   /users/:id/role
```

---

# Protected Routes

| Route     | USER | ADMIN |
| --------- | ---- | ----- |
| Dashboard | ✅   | ✅    |
| Profile   | ✅   | ✅    |
| Users     | ❌   | ✅    |

---

# Things I Focused On

- Clean folder structure
- JWT Authentication
- Role Based Authorization
- Prisma ORM
- Middleware separation
- Axios interceptors
- Route protection
- Reusable API service layer

---

# Known Limitations

- UI is basic and was not the primary focus.
- Refresh token flow has been implemented but still needs some improvements in certain expiration scenarios.
- Form validation is minimal.
- No pagination/search implementation for users list.
- No automated tests.

---

# Possible Improvements

- Better responsive UI
- Better error handling
- Toast notifications
- Unit & Integration tests
- Docker support
- Deployment
- Email verification
- Forgot Password
- Profile picture upload

---

# Common Issues

### Prisma Client Error

Run

```bash
npx prisma generate
```

---

### Migration Issues

```bash
npx prisma migrate dev
```

---

### Database Connection Error

Verify your `.env` file and check whether MySQL server is running.

---

### JWT Error

Make sure both

```
JWT_ACCESS_SECRET
JWT_REFRESH_SECRET
```

are added correctly inside `.env`.

---

### CORS Error

Check backend CORS configuration and frontend API URL.

---

### Module Not Found

Delete dependencies and reinstall

```bash
rm -rf node_modules
npm install
```

Windows

```bash
rmdir /s node_modules
npm install
```

---

# Author

Developed as part of a Full Stack Developer interview assignment.

The main objective of this project was to demonstrate backend development, authentication, authorization, and API design rather than building a production-ready frontend.
