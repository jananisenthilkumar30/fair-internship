const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Company = require('../models/Company');

// STUDENT CONTROLLERS
const studentRegister = async (req, res) => {
  try {
    const { name, email, password, college } = req.body;

    if (!name || !email || !password || !college) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const student = new Student({ name, email, password, college });
    await student.save();

    const token = jwt.sign(
      { id: student._id, role: 'student', email: student.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Student registered successfully',
      token,
      user: { id: student._id, name: student.name, email: student.email, role: 'student' },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const studentLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await student.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: student._id, role: 'student', email: student.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: student._id, name: student.name, email: student.email, role: 'student' },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// COMPANY CONTROLLERS
const companyRegister = async (req, res) => {
  try {
    const { companyName, email, password, isStartup, csrContributor } = req.body;

    if (!companyName || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingCompany = await Company.findOne({ email });
    if (existingCompany) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const company = new Company({
      companyName,
      email,
      password,
      isStartup: isStartup || false,
      csrContributor: csrContributor || false,
    });
    await company.save();

    const token = jwt.sign(
      { id: company._id, role: 'company', email: company.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Company registered successfully',
      token,
      user: {
        id: company._id,
        companyName: company.companyName,
        email: company.email,
        isStartup: company.isStartup,
        csrContributor: company.csrContributor,
        role: 'company',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const companyLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const company = await Company.findOne({ email });
    if (!company) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await company.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: company._id, role: 'company', email: company.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: company._id,
        companyName: company.companyName,
        email: company.email,
        isStartup: company.isStartup,
        csrContributor: company.csrContributor,
        role: 'company',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { studentRegister, studentLogin, companyRegister, companyLogin };
