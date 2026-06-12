const Submission = require('../models/Submission');
const Internship = require('../models/Internship');

const createSubmission = async (req, res) => {
  try {
    const { submissionLink } = req.body;
    const internshipId = req.params.internshipId;
    const studentId = req.user.id;

    if (!submissionLink) {
      return res.status(400).json({ message: 'Submission link is required' });
    }

    const internship = await Internship.findById(internshipId);
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }

    if (!internship.applicants.includes(studentId)) {
      return res.status(403).json({ message: 'You are not eligible to submit for this internship' });
    }

    const existingSubmission = await Submission.findOne({
      studentId,
      internshipId,
    });

    if (existingSubmission) {
      return res.status(400).json({ message: 'Already submitted for this internship' });
    }

    const submission = new Submission({
      studentId,
      internshipId,
      submissionLink,
      rewardAmount: internship.stipend,
      status: 'Pending',
    });

    await submission.save();

    res.status(201).json({
      message: 'Submission created successfully',
      submission,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const approveSubmission = async (req, res) => {
  try {
    const submissionId = req.params.id;

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    const internship = await Internship.findById(submission.internshipId);
    if (internship.companyId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to approve this submission' });
    }

    submission.status = 'Approved';
    await submission.save();

    res.json({
      message: 'Submission approved successfully',
      submission,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const payReward = async (req, res) => {
  try {
    const submissionId = req.params.id;

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    if (submission.status !== 'Approved') {
      return res.status(400).json({ message: 'Submission must be approved before payment' });
    }

    const internship = await Internship.findById(submission.internshipId);
    if (internship.companyId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to pay this submission' });
    }

    submission.rewardPaid = true;
    await submission.save();

    res.json({
      message: 'Reward paid successfully',
      submission,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getStudentSubmissions = async (req, res) => {
  try {
    const studentId = req.user.id;

    const submissions = await Submission.find({ studentId })
      .populate('internshipId', 'title stipend')
      .populate('studentId', 'name email');

    res.json({
      message: 'Student submissions fetched successfully',
      submissions,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getCompanySubmissions = async (req, res) => {
  try {
    const companyId = req.user.id;

    const internships = await Internship.find({ companyId });
    const internshipIds = internships.map((i) => i._id);

    const submissions = await Submission.find({ internshipId: { $in: internshipIds } })
      .populate('studentId', 'name email')
      .populate('internshipId', 'title stipend');

    res.json({
      message: 'Company submissions fetched successfully',
      submissions,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  createSubmission,
  approveSubmission,
  payReward,
  getStudentSubmissions,
  getCompanySubmissions,
};
