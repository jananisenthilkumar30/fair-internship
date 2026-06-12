const Internship = require('../models/Internship');
const Company = require('../models/Company');

const createInternship = async (req, res) => {
  try {
    const { title, description, stipend, csrSupported, taskDescription } = req.body;
    const companyId = req.user.id;

    if (!title || !description || !stipend || !taskDescription) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (stipend <= 0) {
      return res.status(400).json({ message: 'Stipend must be greater than 0' });
    }

    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const internship = new Internship({
      title,
      description,
      stipend,
      csrSupported: csrSupported || false,
      taskDescription,
      companyId,
      applicants: [],
    });

    await internship.save();

    res.status(201).json({
      message: 'Internship created successfully',
      internship,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAllInternships = async (req, res) => {
  try {
    const internships = await Internship.find()
      .populate('companyId', 'companyName isStartup csrContributor email')
      .populate('applicants', 'name email');

    res.json({
      message: 'Internships fetched successfully',
      internships,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getCompanyInternships = async (req, res) => {
  try {
    const companyId = req.user.id;
    const internships = await Internship.find({ companyId })
      .populate('applicants', 'name email college');

    res.json({
      message: 'Company internships fetched successfully',
      internships,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const applyInternship = async (req, res) => {
  try {
    const internshipId = req.params.id;
    const studentId = req.user.id;

    const internship = await Internship.findById(internshipId);
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }

    if (internship.applicants.includes(studentId)) {
      return res.status(400).json({ message: 'Already applied to this internship' });
    }

    internship.applicants.push(studentId);
    await internship.save();

    res.json({
      message: 'Application submitted successfully',
      internship,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { createInternship, getAllInternships, getCompanyInternships, applyInternship };
