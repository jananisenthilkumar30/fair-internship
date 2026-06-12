const express = require('express');
const {
  createSubmission,
  approveSubmission,
  payReward,
  getStudentSubmissions,
  getCompanySubmissions,
} = require('../controllers/submissionController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Student routes
router.post('/:internshipId', authMiddleware, roleMiddleware('student'), createSubmission);
router.get('/student/all', authMiddleware, roleMiddleware('student'), getStudentSubmissions);

// Company routes
router.put('/approve/:id', authMiddleware, roleMiddleware('company'), approveSubmission);
router.put('/pay/:id', authMiddleware, roleMiddleware('company'), payReward);
router.get('/company/all', authMiddleware, roleMiddleware('company'), getCompanySubmissions);

module.exports = router;
