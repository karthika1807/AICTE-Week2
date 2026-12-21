# Mini Project – Notes App Backend

## Description
A secure Notes App REST API developed using Node.js, Express.js and MongoDB.

## Features
- Create new notes.
- View saved notes.
- Update existing notes.
- Delete notes.
- Secure note operations using JWT authentication.
- Store notes in MongoDB.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/notes | Create a note |
| GET | /api/notes | Get all notes |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Postman

## Testing
All CRUD operations were tested successfully using Postman.

Screenshots of the API testing are available in the `screenshots` folder.