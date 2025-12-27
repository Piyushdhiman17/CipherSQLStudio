# Data Flow Diagram - Query Execution Flow

This document describes the complete flow when a user executes a SQL query in CipherSQLStudio.

## Flow Overview

```
User Interface → Frontend → Backend API → PostgreSQL → Backend → Frontend → User Interface
```

## Detailed Step-by-Step Flow

### 1. **User Action: Writing & Executing Query**
   - User writes SQL query in Monaco Editor component
   - Query is stored in React component state
   - User clicks "Execute Query" button
   - **Component**: `AssignmentAttempt.js` → `handleExecuteQuery()` function

### 2. **Frontend: API Request Preparation**
   - Frontend validates query is not empty
   - Frontend sets `executing` state to `true` (shows loading spinner)
   - **Service**: `api.js` → `queryAPI.execute(query, assignmentId)`
   - Axios POST request sent to: `/api/query/execute`
   - **Request Body**: `{ query: "SELECT * FROM...", assignmentId: "..." }`

### 3. **Network: HTTP Request**
   - HTTP POST request travels from client (port 3000) to server (port 5000)
   - CORS middleware validates request origin
   - Rate limiter checks request count
   - Express.json() middleware parses JSON body

### 4. **Backend: Route Handling**
   - **Route**: `/routes/query.js` receives request
   - Routes to controller: `queryController.executeQuery(req, res)`

### 5. **Backend: Query Validation & Sanitization**
   - **Controller**: `queryController.js`
   - Validates query exists and is not empty
   - Extracts query type (first keyword)
   - Security Check: Ensures only SELECT queries allowed
   - Security Check: Blocks dangerous keywords (DROP, DELETE, INSERT, etc.)
   - If validation fails → Return 400 error response

### 6. **Backend: Database Connection**
   - Acquires PostgreSQL client from connection pool
   - **Config**: `postgres.js` provides connection pool
   - Sets statement timeout to 5 seconds (prevents long-running queries)
   - Records start time for execution time calculation

### 7. **PostgreSQL: Query Execution**
   - Query sent to PostgreSQL database
   - PostgreSQL parses and validates SQL syntax
   - Query executes against sandbox database tables
   - If syntax error → PostgreSQL throws error
   - If successful → Returns result set with rows and metadata

### 8. **Backend: Result Processing**
   - Calculates execution time: `Date.now() - startTime`
   - Formats result object:
     ```javascript
     {
       rows: [...],           // Actual data rows
       rowCount: 5,          // Number of rows returned
       fields: [...],        // Column metadata
       executionTime: 45     // Time in milliseconds
     }
     ```

### 9. **Backend: Save Attempt to MongoDB**
   - **Model**: `Attempt.js`
   - Creates new attempt record:
     ```javascript
     {
       assignmentId: "...",
       query: "SELECT...",
       executionTime: 45,
       userId: "guest"
     }
     ```
   - Saved to MongoDB for history tracking

### 10. **Backend: Release Resources**
   - PostgreSQL client released back to connection pool
   - Response prepared with success status

### 11. **Network: HTTP Response**
   - JSON response sent back to frontend:
     ```javascript
     {
       success: true,
       data: {
         rows: [...],
         rowCount: 5,
         fields: [...],
         executionTime: 45
       }
     }
     ```

### 12. **Frontend: Response Handling**
   - Axios receives response in `.then()` block
   - **Component**: `AssignmentAttempt.js`
   - Updates React state: `setResults(response.data.data)`
   - Sets `executing` to `false` (hides loading spinner)
   - Sets `error` to `null` (clears any previous errors)

### 13. **Frontend: State Update Triggers Re-render**
   - React detects state change
   - **Component**: `ResultsPanel.js` re-renders with new results
   - Displays:
     - Row count badge
     - Execution time badge
     - Results table with column headers
     - Data rows formatted in HTML table

### 14. **User Interface: Display Results**
   - User sees formatted table with query results
   - Execution time displayed (e.g., "45ms")
   - Row count displayed (e.g., "5 rows")
   - Table is scrollable if many rows/columns

## Error Flow (If Query Fails)

### Alternative Path at Step 7:
   - PostgreSQL returns error (syntax error, table not found, etc.)
   - Backend catches error in `catch` block
   - Error response sent:
     ```javascript
     {
       success: false,
       message: "Query execution failed",
       error: "syntax error at or near..."
     }
     ```
   - Frontend receives error response
   - Updates state: `setError(errorMessage)`
   - **Component**: `ResultsPanel.js` displays error panel
   - User sees red error box with error message

## Data Flow Diagram (Visual Representation)

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│  Monaco Editor: User writes query "SELECT * FROM students"     │
│  [Execute Button] clicked                                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React - Port 3000)                 │
│                                                                  │
│  Component: AssignmentAttempt.js                                │
│  ├─ handleExecuteQuery() triggered                              │
│  ├─ State update: executing = true                              │
│  └─ api.queryAPI.execute(query, assignmentId)                   │
│                                                                  │
│  Service: api.js                                                │
│  └─ axios.post('/api/query/execute', {                          │
│       query: "SELECT * FROM students",                          │
│       assignmentId: "abc123"                                    │
│     })                                                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    HTTP POST Request
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND (Express - Port 5000)                  │
│                                                                  │
│  Middleware Stack:                                              │
│  ├─ CORS: Validate origin                                       │
│  ├─ Rate Limiter: Check request count                           │
│  └─ express.json(): Parse request body                          │
│                                                                  │
│  Route: /routes/query.js                                        │
│  └─ POST /api/query/execute → queryController.executeQuery     │
│                                                                  │
│  Controller: queryController.js                                 │
│  ├─ Validate query exists                                       │
│  ├─ Check query type = SELECT                                   │
│  ├─ Block dangerous keywords                                    │
│  └─ ✓ Validation passed                                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│               POSTGRESQL CONNECTION POOL                        │
│                                                                  │
│  Config: postgres.js                                            │
│  ├─ Get client from pool                                        │
│  ├─ Set timeout: 5000ms                                         │
│  └─ Start timer                                                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    POSTGRESQL DATABASE                          │
│                       (Sandbox Environment)                     │
│                                                                  │
│  Query: SELECT * FROM students                                  │
│  ├─ Parse SQL syntax                                            │
│  ├─ Validate table exists                                       │
│  ├─ Execute query plan                                          │
│  └─ Return result set:                                          │
│      {                                                           │
│        rows: [                                                   │
│          {id: 1, name: "Alice", age: 20, ...},                  │
│          {id: 2, name: "Bob", age: 22, ...}                     │
│        ],                                                        │
│        fields: [{name: "id"}, {name: "name"}, ...]             │
│      }                                                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    Results Returned
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND PROCESSING                           │
│                                                                  │
│  Controller: queryController.js                                 │
│  ├─ Calculate execution time: 45ms                              │
│  ├─ Format response object                                      │
│  ├─ Save attempt to MongoDB:                                    │
│  │   Model: Attempt.js                                          │
│  │   {                                                           │
│  │     assignmentId: "abc123",                                  │
│  │     query: "SELECT * FROM students",                         │
│  │     executionTime: 45                                        │
│  │   }                                                           │
│  └─ Release PostgreSQL client                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    HTTP Response
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NETWORK RESPONSE                             │
│                                                                  │
│  Status: 200 OK                                                 │
│  Body:                                                           │
│  {                                                               │
│    success: true,                                               │
│    data: {                                                       │
│      rows: [{id: 1, name: "Alice", ...}, ...],                 │
│      rowCount: 5,                                               │
│      fields: [{name: "id"}, ...],                              │
│      executionTime: 45                                          │
│    }                                                             │
│  }                                                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                  FRONTEND STATE UPDATE                          │
│                                                                  │
│  Component: AssignmentAttempt.js                                │
│  ├─ Receive response in .then() block                           │
│  ├─ setResults(response.data.data)                              │
│  ├─ setExecuting(false)                                         │
│  └─ setError(null)                                              │
│                                                                  │
│  React Re-render triggered                                      │
│  └─ ResultsPanel component receives new props                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     USER INTERFACE UPDATE                       │
│                                                                  │
│  Component: ResultsPanel.js                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Query Results              5 rows          45ms          │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │ id │ name         │ age │ grade │ email               │  │
│  ├────┼──────────────┼─────┼───────┼─────────────────────┤  │
│  │ 1  │ Alice Johnson│ 20  │ A     │ alice@email.com     │  │
│  │ 2  │ Bob Smith    │ 22  │ B     │ bob@email.com       │  │
│  │ 3  │ Carol White  │ 21  │ A     │ carol@email.com     │  │
│  │ 4  │ David Brown  │ 23  │ C     │ david@email.com     │  │
│  │ 5  │ Eve Davis    │ 20  │ B     │ eve@email.com       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  User can now see the results!                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Key Technologies Used in Each Step

1. **Frontend**: React, React State Management, Monaco Editor, Axios
2. **Network**: HTTP, CORS, JSON
3. **Backend**: Express.js, Node.js, Middleware
4. **Database**: PostgreSQL (queries), MongoDB (persistence)
5. **Security**: Query validation, Rate limiting, Helmet.js

## Performance Considerations

- **Connection Pooling**: PostgreSQL connections are reused via pool
- **Query Timeout**: 5-second limit prevents resource exhaustion
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Efficient State Updates**: React only re-renders affected components
- **Error Handling**: Proper error boundaries prevent cascading failures

---

**Note**: This diagram should be drawn by hand for the assignment submission to demonstrate understanding of the architecture.
