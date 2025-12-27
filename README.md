# CipherSQLStudio

A browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent hints.

## 🎯 Features

### Core Features
- **Assignment Listing Page**: Browse all available SQL assignments with difficulty levels
- **Interactive SQL Editor**: Monaco Editor integration for writing SQL queries
- **Real-time Query Execution**: Execute queries against PostgreSQL sandbox database
- **Sample Data Viewer**: View table schemas and sample data
- **Intelligent LLM Hints**: Get hints (not solutions) from AI to guide your learning
- **Results Panel**: See formatted query results with execution time
- **Mobile-First Responsive Design**: Works seamlessly on all devices

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Navigation
- **Monaco Editor** - Code editor
- **Axios** - HTTP client
- **SCSS** - Styling (mobile-first approach)

### Backend
- **Node.js & Express.js** - Server runtime and framework
- **PostgreSQL** - SQL sandbox database for query execution
- **MongoDB** - Persistent storage for assignments and attempts
- **OpenAI API** - LLM integration for hints

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenAI API key (or other LLM API)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
cd CipherSQLStudioP
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env with your credentials
# Required variables:
# - MONGODB_URI: Your MongoDB connection string
# - PG_HOST, PG_PORT, PG_DATABASE, PG_USER, PG_PASSWORD: PostgreSQL credentials
# - OPENAI_API_KEY: Your OpenAI API key
```

### 3. PostgreSQL Database Setup

Create a new PostgreSQL database for the sandbox:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE sqlsandbox;

# Exit psql
\q
```

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env if backend URL is different
# REACT_APP_API_URL=http://localhost:5000/api
```

### 5. Seed Sample Data (Optional)

To create sample assignments, you can use the provided seed script:

```bash
cd backend
node seed/seedAssignments.js
```

## 🏃‍♂️ Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend Development Server
```bash
cd frontend
npm start
# Application runs on http://localhost:3000
```

## 📁 Project Structure

```
CipherSQLStudioP/
├── backend/
│   ├── config/
│   │   ├── database.js          # MongoDB connection
│   │   └── postgres.js          # PostgreSQL connection
│   ├── controllers/
│   │   ├── assignmentController.js
│   │   ├── queryController.js
│   │   └── hintController.js
│   ├── models/
│   │   ├── Assignment.js
│   │   └── Attempt.js
│   ├── routes/
│   │   ├── assignments.js
│   │   ├── query.js
│   │   └── hints.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── AssignmentCard/
│   │   │   ├── Loader/
│   │   │   ├── QuestionPanel/
│   │   │   ├── SampleDataViewer/
│   │   │   ├── ResultsPanel/
│   │   │   └── HintModal/
│   │   ├── pages/
│   │   │   ├── AssignmentList/
│   │   │   └── AssignmentAttempt/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   └── main.scss
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## 🎨 Styling Approach

The application uses **vanilla SCSS** with a **mobile-first responsive design**:

- **Breakpoints**: 320px, 641px, 1024px, 1281px
- **SCSS Features**: Variables, mixins, nesting, and partials
- **Naming Convention**: BEM-like methodology
- **Touch-Friendly**: Optimized for mobile interaction

## 🔒 Security Features

- **Query Sanitization**: Only SELECT queries allowed
- **SQL Injection Prevention**: Dangerous keywords blocked
- **Query Timeout**: 5-second execution limit
- **Rate Limiting**: 100 requests per 15 minutes
- **CORS Protection**: Configured allowed origins
- **Helmet.js**: Security headers

## 🤖 LLM Integration

The hint system uses prompt engineering to ensure the LLM provides **guidance, not solutions**:

- System prompt instructs to give hints only
- Context includes assignment question and schema
- User query provides additional context
- Temperature set to 0.7 for balanced responses
- Max tokens limited to 200 for concise hints

## 📊 Data Flow

### Query Execution Flow:
1. User writes SQL query in Monaco Editor
2. Click "Execute" button
3. Frontend sends query + assignmentId to `/api/query/execute`
4. Backend validates query (SELECT only, no dangerous keywords)
5. Query executed against PostgreSQL sandbox
6. Attempt saved to MongoDB
7. Results returned to frontend
8. Results displayed in Results Panel

### Hint Generation Flow:
1. User clicks "Get Hint" button
2. Frontend sends assignmentId + optional userQuery to `/api/hints`
3. Backend fetches assignment details from MongoDB
4. Constructs prompt with assignment context
5. Calls OpenAI API with engineered prompt
6. Returns hint to frontend
7. Hint displayed in modal

## 🌐 API Endpoints

### Assignments
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get assignment by ID
- `POST /api/assignments` - Create new assignment (admin)

### Query Execution
- `POST /api/query/execute` - Execute SQL query
- `GET /api/query/history/:assignmentId` - Get query history

### Hints
- `POST /api/hints` - Get AI-generated hint

## 🧪 Creating New Assignments

Assignments can be created via the API:

```javascript
POST /api/assignments
{
  "title": "Select All Employees",
  "description": "Learn to retrieve all records from a table",
  "difficulty": "Easy",
  "question": "Write a query to select all employees from the employees table.",
  "tableName": "employees",
  "tableSchema": {
    "id": "SERIAL PRIMARY KEY",
    "name": "VARCHAR(100)",
    "department": "VARCHAR(50)",
    "salary": "INTEGER"
  },
  "sampleData": [
    { "id": 1, "name": "John Doe", "department": "IT", "salary": 75000 },
    { "id": 2, "name": "Jane Smith", "department": "HR", "salary": 65000 }
  ],
  "hints": ["Think about the basic SELECT syntax", "You need to specify the table name"]
}
```

## 📱 Mobile Responsiveness

The app is fully responsive across all breakpoints:

- **Mobile (320px)**: Tabbed interface for different panels
- **Mobile Large (641px)**: Improved spacing and typography
- **Tablet (1024px)**: Side-by-side layout with split panels
- **Desktop (1281px)**: Full-width layout with optimized spacing

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
PG_HOST=localhost
PG_PORT=5432
PG_DATABASE=sqlsandbox
PG_USER=postgres
PG_PASSWORD=your_password
OPENAI_API_KEY=your_openai_api_key
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎓 Usage Guide

1. **Browse Assignments**: View all available SQL assignments on the home page
2. **Filter by Difficulty**: Use Easy/Medium/Hard filters
3. **Select Assignment**: Click on an assignment card
4. **View Question**: Read the assignment question and requirements
5. **Check Sample Data**: Review table schema and sample rows
6. **Write Query**: Use the Monaco Editor to write your SQL query
7. **Get Hints**: Click "Get Hint" if you need guidance
8. **Execute Query**: Click "Execute" to run your query
9. **View Results**: See the query results and execution time

## 🚧 Future Enhancements

- User authentication and authorization
- Progress tracking and achievement system
- Query history and bookmarks
- Assignment difficulty progression
- Leaderboard and scoring system
- Multi-table assignments
- Advanced query validation

## 📝 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- Monaco Editor for the excellent code editor
- OpenAI for the GPT API
- React and Express communities

---

**Built with ❤️ for SQL learners**
