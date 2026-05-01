const express = require('express');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const courses = await Course.find({ status: 'published' }).populate('instructorId', 'name');
  res.json(courses);
});

router.get('/my-enrolled', auth, async (req, res) => {
  const enrollments = await Enrollment.find({ studentId: req.user.id }).populate('courseId');
  res.json(enrollments);
});

router.get('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id).populate('instructorId', 'name');
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json(course);
});

router.post('/enroll', auth, async (req, res) => {
  const { courseId } = req.body;
  const course = await Course.findById(courseId);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  const existing = await Enrollment.findOne({ studentId: req.user.id, courseId });
  if (existing) return res.status(400).json({ error: 'Already enrolled' });
  const enrollment = new Enrollment({ studentId: req.user.id, courseId });
  await enrollment.save();
  await User.findByIdAndUpdate(req.user.id, { $push: { enrolledCourses: courseId } });
  res.json({ message: 'Enrolled successfully' });
});

router.post('/complete-lesson', auth, async (req, res) => {
  const { courseId, lessonId } = req.body;
  let enrollment = await Enrollment.findOne({ studentId: req.user.id, courseId });
  if (!enrollment) return res.status(404).json({ error: 'Not enrolled' });
  if (!enrollment.completedLessons.includes(lessonId)) {
    enrollment.completedLessons.push(lessonId);
    const course = await Course.findById(courseId);
    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    enrollment.progress = (enrollment.completedLessons.length / totalLessons) * 100;
    await enrollment.save();
  }
  res.json({ progress: enrollment.progress });
});
router.post('/generate-certificate', auth, async (req, res) => {
  const { courseId } = req.body;
  const enrollment = await Enrollment.findOne({ studentId: req.user.id, courseId });
  if (!enrollment || enrollment.finalExamScore < 70) return res.status(400).json({ error: 'Not eligible' });
  const course = await Course.findById(courseId);
  const user = await User.findById(req.user.id);
  const certPath = await generateCertificate(user.name, course.title, new Date().toLocaleDateString());
  enrollment.certificateUrl = certPath;
  await enrollment.save();
  res.json({ url: certPath });
});

module.exports = router;