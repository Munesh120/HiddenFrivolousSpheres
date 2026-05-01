const express = require('express');
const Course = require('../models/Course');
const Transaction = require('../models/Transaction');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/pay', auth, async (req, res) => {
  const { courseId } = req.body;
  const course = await Course.findById(courseId);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  const existing = await Enrollment.findOne({ studentId: req.user.id, courseId });
  if (existing) return res.status(400).json({ error: 'Already enrolled' });
  
  if (course.price === 0) {
    await Enrollment.create({ studentId: req.user.id, courseId });
    await User.findByIdAndUpdate(req.user.id, { $push: { enrolledCourses: courseId } });
    return res.json({ message: 'Enrolled in free course' });
  }
  
  // Simulate payment
  const adminCut = course.price * 0.2;
  const instructorCut = course.price * 0.8;
  await Transaction.create({
    courseId,
    studentId: req.user.id,
    instructorId: course.instructorId,
    amount: course.price,
    adminCut,
    instructorCut
  });
  await Enrollment.create({ studentId: req.user.id, courseId });
  await User.findByIdAndUpdate(req.user.id, { $push: { enrolledCourses: courseId } });
  res.json({ message: 'Payment successful, enrolled in course' });
});

module.exports = router;