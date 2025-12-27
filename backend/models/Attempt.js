const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true
  },
  userId: {
    type: String,
    required: true,
    default: 'guest'
  },
  query: {
    type: String,
    required: true
  },
  isCorrect: {
    type: Boolean,
    default: false
  },
  executionTime: {
    type: Number
  },
  attemptedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Attempt', attemptSchema);
