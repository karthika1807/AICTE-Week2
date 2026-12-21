# Assignment 2 – User Authentication API

## Description
A user authentication REST API developed using Node.js, Express.js and MongoDB.

## Features
- Register new users.
- Securely hash passwords using bcryptjs.
- Login with registered credentials.
- Generate JWT tokens after successful login.
- Protect routes using JWT authentication middleware.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- Postman

## Testing
Registration and login APIs were tested successfully using Postman.

Screenshots of the API testing are available in the `screenshots` folder.
