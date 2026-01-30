# Message Board Application

A simple full-stack application with React frontend and Node.js backend for managing messages.

## Features

- Create, Read, Update, Delete (CRUD) messages
- Each message contains: Date, First Name, Last Name, and Message
- Generate random sample data
- All functions available on a single page
- SQLite database for data persistence

## Project Structure

```
├── backend/
│   ├── server.js          # Express API server
│   ├── package.json       # Backend dependencies
│   └── messages.db        # SQLite database (created on first run)
└── frontend/
    ├── public/
    │   └── index.html     # HTML template
    ├── src/
    │   ├── App.jsx        # Main React component
    │   ├── App.css        # Component styles
    │   ├── index.js       # React entry point
    │   └── index.css      # Base styles
    └── package.json       # Frontend dependencies
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```

   The backend will run on http://localhost:3000

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on http://localhost:3001 (or next available port)

## API Endpoints

- `GET /api/messages` - Get all messages
- `GET /api/messages/:id` - Get a specific message
- `POST /api/messages` - Create a new message
- `PUT /api/messages/:id` - Update a message
- `DELETE /api/messages/:id` - Delete a message
- `POST /api/messages/generate` - Generate random sample data
- `GET /health` - Health check endpoint

## Using the Application

1. **Add Message**: Fill out the form with First Name, Last Name, and Message, then click "Create Message"
2. **Edit Message**: Click the "Edit" button on any message card, modify the form, and click "Update Message"
3. **Delete Message**: Click the "Delete" button on any message card
4. **Generate Sample Data**: Click "Generate Random Data" to add 5 random messages
5. **Refresh**: Click the "Refresh" button to reload all messages

## Database

The application uses SQLite with a single table:

```sql
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  message TEXT NOT NULL
)
```

The database file (`messages.db`) is created automatically in the backend directory on first run.

## Next Steps for Azure Deployment

This application is ready to be containerized and deployed to Azure. The next steps would be:

1. Create Dockerfiles for frontend and backend
2. Build Docker images
3. Deploy to Azure Container Apps or Azure Container Instances
4. Configure networking between containers
5. Optionally migrate to Azure SQL Database instead of SQLite

## Technologies Used

- **Frontend**: React, CSS
- **Backend**: Node.js, Express
- **Database**: SQLite
- **Data Generation**: Faker.js