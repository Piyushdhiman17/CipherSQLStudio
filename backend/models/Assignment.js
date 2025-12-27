const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true
  },
  question: {
    type: String,
    required: true
  },
  tableName: {
    type: String,
    required: true
  },
  tableSchema: {
    type: Object,
    required: true
  },
  sampleData: {
    type: Array,
    required: true
  },
  expectedOutput: {
    type: String,
    required: false
  },
  hints: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Assignment', assignmentSchema);
