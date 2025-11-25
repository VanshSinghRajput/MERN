const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { verifyToken, requireRole } = require('../middleware/auth');

// create course (instructor only)
router.post('/', verifyToken, requireRole('instructor'), async (req,res) => {
  try {
    const { name, description } = req.body;
    const instructorId = req.user.id;
    const course = new Course({ name, description, instructor: instructorId });
    await course.save();
    res.json(course);
  } catch (err) { console.error(err); res.status(500).json({error:'server'}) }
});

// list all courses
router.get('/', async (req,res) => {
  try {
    const courses = await Course.find().populate('instructor','name email');
    res.json(courses);
  } catch (err) { console.error(err); res.status(500).json({error:'server'}) }
});

module.exports = router;
