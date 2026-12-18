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
## AI-Assisted Development Using CodeZero

CodeZero (Frigga Labs VS Code extension) was used as an AI-assisted development and code review tool during this project.

### Activities Performed

**1. Project Structure and Architecture Review**
- Analyzed the project folder structure.
- Understood the roles of React, Express, and MongoDB.
- Reviewed communication between frontend and backend.

**2. Backend Code Review**
- Reviewed `server/models/Expense.js`.
- Reviewed `server/Routes/expenseRoutes.js`.
- Understood GET, POST, PUT, and DELETE operations.
- Identified possible validation and error-handling improvements.

**3. Frontend Code Review**
- Reviewed `client/src/App.jsx`.
- Understood React state management using `useState` and `useEffect`.
- Reviewed API communication using `fetch()`.
- Examined form validation, editing, deletion, and error handling.

**4. Error Handling and Testing Review**
- Reviewed frontend error-handling scenarios.
- Prepared manual testing checklists for Create, Read, Update, and Delete operations.
- Identified test cases for invalid inputs, backend connection failures, and unsuccessful API responses.
- Explored how Chrome DevTools can be used to inspect network requests.

### Independent Verification
- Started the React frontend development server.
- Started the Express backend server.
- Verified the MongoDB Atlas connection.
- Opened and checked the application in the browser.
- Reviewed CodeZero's suggestions against the existing source code.

### Outcome
CodeZero helped me understand the project architecture, review existing implementation, identify possible improvements, and prepare testing scenarios.

The four activities were analysis and review tasks. CodeZero did not directly modify project files during these activities.
## Application Screenshots

### Expense Tracker Dashboard

![Campus Expense Tracker Dashboard](client/dashboard.png/Screenshot%202026-12-18%20193901.png)

### Expense Tracker Application

![Campus Expense Tracker](client/dashboard.png/Screenshot%202026-12-18%20193920.png)

## Known Limitations and Future Improvements

- Expense listing does not currently include pagination.
- More comprehensive date validation can be added.
- Invalid MongoDB ObjectId handling can be improved.
- Loading indicators and success notifications can improve the user experience.
- Automated backend and frontend tests can be added in future versions.

