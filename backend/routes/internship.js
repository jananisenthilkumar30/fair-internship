const express = require('express');
const {
  createInternship,
  getAllInternships,
  getCompanyInternships,
  applyInternship,
} = require('../controllers/internshipController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Public route
router.get('/all', getAllInternships);

// Protected routes
router.post('/create', authMiddleware, roleMiddleware('company'), createInternship);
router.get('/company', authMiddleware, roleMiddleware('company'), getCompanyInternships);
router.post('/apply/:id', authMiddleware, roleMiddleware('student'), applyInternship);

module.exports = router;
