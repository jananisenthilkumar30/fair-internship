const express = require('express');
const {
  studentRegister,
  studentLogin,
  companyRegister,
  companyLogin,
} = require('../controllers/authController');

const router = express.Router();

// Student routes
router.post('/student/register', studentRegister);
router.post('/student/login', studentLogin);

// Company routes
router.post('/company/register', companyRegister);
router.post('/company/login', companyLogin);

module.exports = router;
