# AICTE Full Stack Development Internship – Week 2

## Overview
This repository contains the assignments and mini project completed as part of the AICTE Full Stack Development Internship – Week 2.

The project focuses on backend development using Node.js, Express.js, MongoDB and REST APIs.

## Assignments

### 1. To-Do List REST API
A RESTful API for managing tasks.

**Features:**
- Add new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks.
- Store task data in MongoDB.

**Folder:** `Assignment-1-ToDo-API/`

### 2. User Authentication API
An API for user registration and login with secure authentication.

**Features:**
- User registration.
- Password hashing using bcryptjs.
- User login.
- JWT token generation.
- Authentication middleware.

**Folder:** `Assignment-2-Authentication-API/`

### 3. Mini Project – Notes App Backend
A secure Notes REST API with CRUD operations.

**Features:**
- Create notes.
- View saved notes.
- Update notes.
- Delete notes.
- JWT-based authentication.
- User-specific note access.

**Folder:** `Mini-Project-Notes-App/`

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- bcryptjs
- JSON Web Token (JWT)
- Postman
- Git and GitHub

## Project Structure

```text
AICTE-Week2/
│
├── Assignment-1-ToDo-API/
│   ├── README.md
│   └── screenshots/
│
├── Assignment-2-Authentication-API/
│   ├── README.md
│   └── screenshots/
│
├── Mini-Project-Notes-App/
│   ├── README.md
│   └── screenshots/
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── Note.js
│   ├── Task.js
│   └── User.js
│
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/karthika1807/AICTE-Week2.git
   ```

2. Navigate to the project directory:

   ```bash
   cd AICTE-Week2
   ```

3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and configure:

   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

5. Start the server:

   ```bash
   node server.js
   ```

6. Test the APIs using Postman at:

   `http://localhost:5000`

## API Testing

All API endpoints were tested using Postman. Screenshots of successful CRUD operations, registration and login are provided in their respective assignment folders.

## Learning Outcomes
- Understanding REST API development.
- Working with MongoDB and Mongoose.
- Implementing CRUD operations.
- Learning user authentication and authorization using JWT.
- Testing APIs using Postman.
- Managing projects using Git and GitHub.

## Author
**Karthika S.**

AICTE Full Stack Development Internship – Week 2
