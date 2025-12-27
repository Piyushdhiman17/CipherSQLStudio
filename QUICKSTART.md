# Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js (v14+) installed
- [ ] PostgreSQL (v12+) installed and running
- [ ] MongoDB Atlas account created (or local MongoDB)
- [ ] OpenAI API key obtained

## Setup Steps

### 1. Install Dependencies

**Option A: Using Setup Script (macOS/Linux)**
```bash
chmod +x setup.sh
./setup.sh
```

**Option B: Manual Installation**
```bash
# Backend
cd backend
npm install
cp .env.example .env

# Frontend
cd ../frontend
npm install
cp .env.example .env
```

### 2. Configure Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ciphersqlstudio
PG_HOST=localhost
PG_DATABASE=sqlsandbox
PG_USER=postgres
PG_PASSWORD=your_password
OPENAI_API_KEY=sk-...
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Setup PostgreSQL Database

```bash
# Create database
createdb sqlsandbox

# OR using psql
psql -U postgres
CREATE DATABASE sqlsandbox;
\q
```

### 4. Seed Sample Data

```bash
cd backend
node seed/seedAssignments.js
```

This will create 5 sample assignments with tables and data.

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 6. Access the Application

Open your browser and navigate to: **http://localhost:3000**

## Troubleshooting

### MongoDB Connection Error
- Verify your MongoDB URI is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure network connectivity

### PostgreSQL Connection Error
- Verify PostgreSQL is running: `pg_isready`
- Check credentials in .env file
- Ensure database exists: `psql -l`

### Port Already in Use
- Backend (5000): `lsof -ti:5000 | xargs kill -9`
- Frontend (3000): `lsof -ti:3000 | xargs kill -9`

### OpenAI API Errors
- Verify your API key is valid
- Check if you have API credits
- Alternative: Use Gemini or other LLM APIs (requires code modification)

## Testing the Application

1. **View Assignments**: Homepage should show assignment cards
2. **Select Assignment**: Click on any assignment
3. **Execute Query**: Write `SELECT * FROM students` and click Execute
4. **Get Hint**: Click "Get Hint" button to test LLM integration
5. **Mobile View**: Resize browser to test responsive design

## Development Tips

- Backend runs on: `http://localhost:5000`
- Frontend runs on: `http://localhost:3000`
- API docs: See README.md for all endpoints
- Hot reload: Both frontend and backend support hot reload

## Creating Custom Assignments

Use the POST endpoint or modify `seed/seedAssignments.js`:

```javascript
{
  title: "Your Assignment Title",
  description: "Brief description",
  difficulty: "Easy", // Easy, Medium, or Hard
  question: "Write a query to...",
  tableName: "your_table",
  tableSchema: {
    id: "SERIAL PRIMARY KEY",
    name: "VARCHAR(100)"
  },
  sampleData: [
    { id: 1, name: "Example" }
  ],
  hints: ["Hint 1", "Hint 2"]
}
```

## Next Steps

- Explore the codebase structure
- Modify SCSS variables for custom theming
- Add more complex SQL assignments
- Implement user authentication (optional)

**Need help?** Check the full README.md for detailed documentation.
