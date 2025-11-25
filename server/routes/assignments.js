const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const { verifyToken, requireRole } = require('../middleware/auth');

// create assignment (instructor)
router.post('/', verifyToken, requireRole('instructor'), async (req,res) => {
  try {
    const { courseId, title, description, dueDate } = req.body;
    const a = new Assignment({ course: courseId, title, description, dueDate });
    await a.save();
    res.json(a);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server' }); }
});

router.get('/course/:courseId', async (req,res) => {
  try {
    const items = await Assignment.find({ course: req.params.courseId });
    res.json(items);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server' }); }
});

module.exports = router;
