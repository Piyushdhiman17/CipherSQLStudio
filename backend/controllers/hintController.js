const axios = require('axios');
const Assignment = require('../models/Assignment');

// Generate contextual hints based on the assignment question
const generateContextualHint = (assignment, userQuery) => {
  const question = assignment.question.toLowerCase();
  
  // Hints based on keywords in the question
  if (question.includes('select') && question.includes('where')) {
    return "💡 Think about using the SELECT clause to choose specific columns and the WHERE clause to filter rows based on a condition. What condition do you need to check?";
  }
  
  if (question.includes('filter') || question.includes('grade')) {
    return "💡 You'll need to filter the results. Use the WHERE clause with an equality condition to check the grade column. Remember to use quotes for text values!";
  }
  
  if (question.includes('join')) {
    return "💡 When combining data from multiple tables, consider which type of JOIN makes sense - INNER JOIN, LEFT JOIN, or RIGHT JOIN. What columns link these tables together?";
  }
  
  if (question.includes('count') || question.includes('group')) {
    return "💡 For counting or grouping data, look into aggregate functions like COUNT(), SUM(), AVG() along with GROUP BY. What are you trying to count or group?";
  }
  
  if (question.includes('order') || question.includes('sort')) {
    return "💡 To sort your results, use the ORDER BY clause. You can sort in ascending (ASC) or descending (DESC) order. Which column should determine the order?";
  }
  
  // Default hint based on basic SELECT structure
  return "💡 Start with SELECT to choose your columns, FROM to specify the table, and WHERE to filter the data. Which columns does the question ask you to display?";
};

exports.getHint = async (req, res) => {
  try {
    const { assignmentId, userQuery } = req.body;

    if (!assignmentId) {
      return res.status(400).json({
        success: false,
        message: 'Assignment ID is required'
      });
    }

    // Get assignment details
    const assignment = await Assignment.findById(assignmentId);
    
    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found'
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    
    // Try Gemini API if key is available
    if (apiKey) {
      try {
        const prompt = `You are a SQL teaching assistant. Provide a SHORT hint (2-3 sentences max) for this SQL question. DO NOT give the full solution.

Question: ${assignment.question}
User's attempt: ${userQuery || 'just starting'}

Give a helpful hint about what SQL clauses or approach to use:`;

        const url = `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`;
        
        const requestBody = {
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 150,
          }
        };

        const response = await axios.post(url, requestBody, {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 5000
        });

        if (response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
          const hint = response.data.candidates[0].content.parts[0].text;
          return res.json({
            success: true,
            data: { hint }
          });
        }
      } catch (apiError) {
        console.log('Gemini API unavailable, using contextual hints:', apiError.message);
      }
    }
    
    // Fallback to contextual hints
    const hint = generateContextualHint(assignment, userQuery);
    
    res.json({
      success: true,
      data: {
        hint
      }
    });
  } catch (error) {
    console.error('Error generating hint:', error);
    
    // Handle Gemini API errors
    if (error.message && error.message.includes('API key')) {
      return res.status(500).json({
        success: false,
        message: 'Gemini API authentication failed. Please check API key configuration.'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error generating hint',
      error: error.message
    });
  }
};

module.exports = exports;
