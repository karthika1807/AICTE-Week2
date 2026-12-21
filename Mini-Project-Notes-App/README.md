# Mini Project – Notes App Backend

## Description
A secure Notes App REST API developed using Node.js, Express.js and MongoDB. It allows authenticated users to create, view, update and delete their notes.

## Features
- Create new notes.
- View all saved notes.
- Update existing notes.
- Delete notes.
- Secure note operations using JWT authentication.
- Hash and verify user passwords using bcryptjs.
- Store note data in MongoDB.
- Ensure users can access only their own notes.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes` | Get all notes of the logged-in user |
| PUT | `/api/notes/:id` | Update an existing note |
| DELETE | `/api/notes/:id` | Delete a note |

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

## Authentication
JWT authentication is used to protect the Notes API endpoints. Users must log in and provide a valid Bearer token to perform note operations.

## How to Run

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and configure:

   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

5. Start the server:

   ```bash
   node server.js
   ```

6. Test the API endpoints using Postman at `http://localhost:5000`.

## Testing
All CRUD operations were tested successfully using Postman.

Screenshots of Create, Read, Update and Delete operations are available in the `screenshots` folder.

## Conclusion
The Notes App Backend successfully implements secure CRUD operations using REST APIs, MongoDB and JWT authentication.
