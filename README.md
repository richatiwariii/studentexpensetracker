# Campus Expense Tracker

A MERN application for students to record and manage daily expenses.

## Features
- Add and view expenses
- Edit and delete expenses
- Calculate total expenses
- Store expense records in MongoDB
- Validate form inputs

## Tech Stack
- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- ODM: Mongoose

## Project Structure
- `client/` - React frontend
- `server/` - Express backend
- `server/models/` - Expense model
- `server/Routes/` - Expense API routes

## Setup

### Backend
From the project root:
```bash
cd server
npm install
```

Create `server/.env` with:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### Frontend
In a second terminal, from the project root:
```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite.

## API Endpoints
Base path: `/api/expenses`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Retrieve expenses |
| POST | `/` | Add an expense |
| PUT | `/:id` | Update an expense |
| DELETE | `/:id` | Delete an expense |

## Database
MongoDB Atlas stores expense records. Mongoose is used for the data model and database operations.

## Testing
Expense creation and retrieval were tested. Update and delete operations should be verified before relying on them.

## AI-Assisted Development
AI assistance was used during development for code understanding and troubleshooting. Specific Code0 activities will be added only after they are completed and verified.

## Future Improvements
- Category filtering
- Monthly summaries
- Expense charts
- User authentication
