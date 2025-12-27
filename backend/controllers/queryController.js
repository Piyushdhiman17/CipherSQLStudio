const pool = require('../config/postgres');
const Attempt = require('../models/Attempt');

// Execute SQL query
exports.executeQuery = async (req, res) => {
  const { query, assignmentId } = req.body;

  if (!query || !query.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Query is required'
    });
  }

  // Basic SQL injection prevention - only allow SELECT statements
  const sanitizedQuery = query.trim();
  const queryType = sanitizedQuery.split(' ')[0].toUpperCase();

  if (queryType !== 'SELECT') {
    return res.status(400).json({
      success: false,
      message: 'Only SELECT queries are allowed'
    });
  }

  // Prevent dangerous keywords
  const dangerousKeywords = ['DROP', 'DELETE', 'UPDATE', 'INSERT', 'ALTER', 'CREATE', 'TRUNCATE', 'EXEC', 'EXECUTE'];
  const upperQuery = sanitizedQuery.toUpperCase();
  
  for (const keyword of dangerousKeywords) {
    if (upperQuery.includes(keyword)) {
      return res.status(400).json({
        success: false,
        message: `Keyword '${keyword}' is not allowed`
      });
    }
  }

  const client = await pool.connect();
  const startTime = Date.now();

  try {
    // Set statement timeout to 5 seconds
    await client.query('SET statement_timeout = 5000');
    
    const result = await client.query(sanitizedQuery);
    const executionTime = Date.now() - startTime;

    // Save attempt to MongoDB
    if (assignmentId) {
      await Attempt.create({
        assignmentId,
        query: sanitizedQuery,
        executionTime,
        userId: 'guest' // Can be replaced with actual user ID when auth is implemented
      });
    }

    res.json({
      success: true,
      data: {
        rows: result.rows,
        rowCount: result.rowCount,
        fields: result.fields.map(f => ({
          name: f.name,
          dataType: f.dataTypeID
        })),
        executionTime
      }
    });
  } catch (error) {
    console.error('Query execution error:', error);
    
    res.status(400).json({
      success: false,
      message: 'Query execution failed',
      error: error.message
    });
  } finally {
    client.release();
  }
};

// Get query history for an assignment
exports.getQueryHistory = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    
    const attempts = await Attempt.find({ assignmentId })
      .sort({ attemptedAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: attempts
    });
  } catch (error) {
    console.error('Error fetching query history:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching query history',
      error: error.message
    });
  }
};

module.exports = exports;
