const Assignment = require('../models/Assignment');
const pool = require('../config/postgres');

// Get all assignments
exports.getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .select('title description difficulty _id')
      .sort({ difficulty: 1, createdAt: -1 });
    
    res.json({
      success: true,
      count: assignments.length,
      data: assignments
    });
  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching assignments',
      error: error.message
    });
  }
};

// Get assignment by ID
exports.getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    
    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found'
      });
    }

    res.json({
      success: true,
      data: assignment
    });
  } catch (error) {
    console.error('Error fetching assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching assignment',
      error: error.message
    });
  }
};

// Create new assignment (Admin functionality)
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, difficulty, question, tableName, tableSchema, sampleData, expectedOutput, hints } = req.body;

    const assignment = await Assignment.create({
      title,
      description,
      difficulty,
      question,
      tableName,
      tableSchema,
      sampleData,
      expectedOutput,
      hints
    });

    // Create table in PostgreSQL sandbox
    await createTableInSandbox(tableName, tableSchema, sampleData);

    res.status(201).json({
      success: true,
      data: assignment
    });
  } catch (error) {
    console.error('Error creating assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating assignment',
      error: error.message
    });
  }
};

// Helper function to create table in PostgreSQL
async function createTableInSandbox(tableName, schema, sampleData) {
  const client = await pool.connect();
  
  try {
    // Drop table if exists
    await client.query(`DROP TABLE IF EXISTS ${tableName}`);

    // Build CREATE TABLE statement
    const columns = Object.entries(schema).map(([name, type]) => {
      return `${name} ${type}`;
    }).join(', ');

    const createTableQuery = `CREATE TABLE ${tableName} (${columns})`;
    await client.query(createTableQuery);

    // Insert sample data
    if (sampleData && sampleData.length > 0) {
      const columnNames = Object.keys(schema).join(', ');
      
      for (const row of sampleData) {
        const values = Object.keys(schema).map(col => {
          const value = row[col];
          return typeof value === 'string' ? `'${value}'` : value;
        }).join(', ');
        
        const insertQuery = `INSERT INTO ${tableName} (${columnNames}) VALUES (${values})`;
        await client.query(insertQuery);
      }
    }

    console.log(`Table ${tableName} created successfully in sandbox`);
  } catch (error) {
    console.error('Error creating table in sandbox:', error);
    throw error;
  } finally {
    client.release();
  }
}

module.exports = exports;
