const express = require('express');
const router = express.Router();
const {
  executeQuery,
  getQueryHistory
} = require('../controllers/queryController');

router.post('/execute', executeQuery);
router.get('/history/:assignmentId', getQueryHistory);

module.exports = router;
