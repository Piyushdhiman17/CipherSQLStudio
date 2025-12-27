require('dotenv').config();
const mongoose = require('mongoose');
const Assignment = require('../models/Assignment');
const pool = require('../config/postgres');

// Sample assignments
const sampleAssignments = [
  {
    title: "Select All Students",
    description: "Learn the basics of SELECT statement",
    difficulty: "Easy",
    question: "Write a query to retrieve all students from the students table. Display all columns.",
    tableName: "students",
    tableSchema: {
      id: "SERIAL PRIMARY KEY",
      name: "VARCHAR(100)",
      age: "INTEGER",
      grade: "VARCHAR(2)",
      email: "VARCHAR(100)"
    },
    sampleData: [
      { id: 1, name: "Alice Johnson", age: 20, grade: "A", email: "alice@email.com" },
      { id: 2, name: "Bob Smith", age: 22, grade: "B", email: "bob@email.com" },
      { id: 3, name: "Carol White", age: 21, grade: "A", email: "carol@email.com" },
      { id: 4, name: "David Brown", age: 23, grade: "C", email: "david@email.com" },
      { id: 5, name: "Eve Davis", age: 20, grade: "B", email: "eve@email.com" }
    ],
    hints: [
      "Use the SELECT keyword followed by column names or *",
      "Specify the table name using the FROM clause"
    ]
  },
  {
    title: "Filter Students by Grade",
    description: "Practice using WHERE clause for filtering",
    difficulty: "Easy",
    question: "Write a query to select all students who have grade 'A'. Display their name and email.",
    tableName: "students",
    tableSchema: {
      id: "SERIAL PRIMARY KEY",
      name: "VARCHAR(100)",
      age: "INTEGER",
      grade: "VARCHAR(2)",
      email: "VARCHAR(100)"
    },
    sampleData: [
      { id: 1, name: "Alice Johnson", age: 20, grade: "A", email: "alice@email.com" },
      { id: 2, name: "Bob Smith", age: 22, grade: "B", email: "bob@email.com" },
      { id: 3, name: "Carol White", age: 21, grade: "A", email: "carol@email.com" },
      { id: 4, name: "David Brown", age: 23, grade: "C", email: "david@email.com" },
      { id: 5, name: "Eve Davis", age: 20, grade: "B", email: "eve@email.com" }
    ],
    hints: [
      "Use WHERE clause to filter records",
      "String values should be enclosed in single quotes"
    ]
  },
  {
    title: "Count Employees by Department",
    description: "Learn aggregate functions and GROUP BY",
    difficulty: "Medium",
    question: "Write a query to count the number of employees in each department. Display department name and employee count, ordered by count in descending order.",
    tableName: "employees",
    tableSchema: {
      id: "SERIAL PRIMARY KEY",
      name: "VARCHAR(100)",
      department: "VARCHAR(50)",
      salary: "INTEGER",
      hire_date: "DATE"
    },
    sampleData: [
      { id: 1, name: "John Doe", department: "IT", salary: 75000, hire_date: "2020-01-15" },
      { id: 2, name: "Jane Smith", department: "HR", salary: 65000, hire_date: "2019-03-20" },
      { id: 3, name: "Mike Johnson", department: "IT", salary: 80000, hire_date: "2021-05-10" },
      { id: 4, name: "Sarah Williams", department: "Finance", salary: 70000, hire_date: "2020-07-01" },
      { id: 5, name: "Tom Brown", department: "IT", salary: 72000, hire_date: "2022-02-14" },
      { id: 6, name: "Lisa Davis", department: "HR", salary: 68000, hire_date: "2021-11-30" }
    ],
    hints: [
      "Use COUNT() aggregate function",
      "GROUP BY is needed when using aggregate functions with other columns",
      "ORDER BY can sort results in DESC (descending) order"
    ]
  },
  {
    title: "Average Salary Above Threshold",
    description: "Practice aggregate functions with HAVING clause",
    difficulty: "Medium",
    question: "Find departments where the average salary is greater than 70000. Display the department name and average salary, rounded to 2 decimal places.",
    tableName: "employees",
    tableSchema: {
      id: "SERIAL PRIMARY KEY",
      name: "VARCHAR(100)",
      department: "VARCHAR(50)",
      salary: "INTEGER",
      hire_date: "DATE"
    },
    sampleData: [
      { id: 1, name: "John Doe", department: "IT", salary: 75000, hire_date: "2020-01-15" },
      { id: 2, name: "Jane Smith", department: "HR", salary: 65000, hire_date: "2019-03-20" },
      { id: 3, name: "Mike Johnson", department: "IT", salary: 80000, hire_date: "2021-05-10" },
      { id: 4, name: "Sarah Williams", department: "Finance", salary: 70000, hire_date: "2020-07-01" },
      { id: 5, name: "Tom Brown", department: "IT", salary: 72000, hire_date: "2022-02-14" },
      { id: 6, name: "Lisa Davis", department: "HR", salary: 68000, hire_date: "2021-11-30" }
    ],
    hints: [
      "Use AVG() function to calculate average",
      "HAVING clause filters grouped results (WHERE filters before grouping)",
      "ROUND() function can format decimal numbers"
    ]
  },
  {
    title: "Top 3 Highest Salaries",
    description: "Master ORDER BY and LIMIT clauses",
    difficulty: "Hard",
    question: "Write a query to find the top 3 employees with the highest salaries. Display their name, department, and salary. If there are ties, include all tied employees.",
    tableName: "employees",
    tableSchema: {
      id: "SERIAL PRIMARY KEY",
      name: "VARCHAR(100)",
      department: "VARCHAR(50)",
      salary: "INTEGER",
      hire_date: "DATE"
    },
    sampleData: [
      { id: 1, name: "John Doe", department: "IT", salary: 75000, hire_date: "2020-01-15" },
      { id: 2, name: "Jane Smith", department: "HR", salary: 65000, hire_date: "2019-03-20" },
      { id: 3, name: "Mike Johnson", department: "IT", salary: 80000, hire_date: "2021-05-10" },
      { id: 4, name: "Sarah Williams", department: "Finance", salary: 70000, hire_date: "2020-07-01" },
      { id: 5, name: "Tom Brown", department: "IT", salary: 72000, hire_date: "2022-02-14" },
      { id: 6, name: "Lisa Davis", department: "HR", salary: 68000, hire_date: "2021-11-30" },
      { id: 7, name: "Chris Wilson", department: "Finance", salary: 85000, hire_date: "2018-06-12" },
      { id: 8, name: "Amy Taylor", department: "IT", salary: 78000, hire_date: "2020-09-25" }
    ],
    hints: [
      "ORDER BY with DESC will sort in descending order",
      "LIMIT restricts the number of results",
      "Consider what happens if multiple employees have the same salary"
    ]
  }
];

// Helper function to create table in PostgreSQL
async function createTableInSandbox(tableName, schema, sampleData) {
  const client = await pool.connect();
  
  try {
    await client.query(`DROP TABLE IF EXISTS ${tableName}`);

    const columns = Object.entries(schema).map(([name, type]) => {
      return `${name} ${type}`;
    }).join(', ');

    const createTableQuery = `CREATE TABLE ${tableName} (${columns})`;
    await client.query(createTableQuery);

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

    console.log(`✓ Table ${tableName} created successfully in PostgreSQL`);
  } catch (error) {
    console.error(`✗ Error creating table ${tableName}:`, error.message);
    throw error;
  } finally {
    client.release();
  }
}

// Main seed function
async function seedDatabase() {
  try {
    console.log('Starting database seeding...\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ Connected to MongoDB\n');

    // Clear existing assignments
    await Assignment.deleteMany({});
    console.log('✓ Cleared existing assignments\n');

    // Create tables and insert assignments
    for (const assignment of sampleAssignments) {
      // Create table in PostgreSQL
      await createTableInSandbox(
        assignment.tableName,
        assignment.tableSchema,
        assignment.sampleData
      );

      // Insert assignment into MongoDB
      await Assignment.create(assignment);
      console.log(`✓ Assignment "${assignment.title}" added to MongoDB\n`);
    }

    console.log('✅ Database seeding completed successfully!');
    console.log(`\nTotal assignments created: ${sampleAssignments.length}`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    await pool.end();
    process.exit();
  }
}

// Run the seed function
seedDatabase();
