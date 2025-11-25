const express = require('express');
const router = express.Router();
const multer = require('multer');
const Submission = require('../models/Submission');
const path = require('path');
const fs = require('fs');
const { verifyToken, requireRole } = require('../middleware/auth');

// multer storage - store in server/uploads
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + '_' + file.originalname);
  }
});
const upload = multer({ storage });

// submit assignment (file optional) - student only
router.post('/', verifyToken, upload.single('file'), async (req,res) => {
  try {
    const { assignmentId } = req.body;
    // ensure student identity from token (ignore passed studentId)
    const studentId = req.user.id;
    const file = req.file;
    const sub = new Submission({
      assignment: assignmentId,
      student: studentId,
      filename: file ? file.originalname : '-',
      filepath: file ? ('/uploads/' + path.basename(file.path)) : '-'
    });
    await sub.save();
    res.json(sub);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server' }); }
});

// list submissions for assignment (protected)
router.get('/assignment/:id', verifyToken, async (req,res) => {
  try {
    const list = await Submission.find({ assignment: req.params.id }).populate('student','name email');
    res.json(list);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server' }); }
});

// grade a submission (instructor only)
router.put('/:id/grade', verifyToken, requireRole('instructor'), async (req,res) => {
  try {
    const { marks, remark } = req.body;
    const sub = await Submission.findById(req.params.id);
    if (!sub) return res.status(404).json({ error: 'Submission not found' });
    sub.marks = marks;
    sub.remark = remark || '';
    await sub.save();
    res.json(sub);
  } catch (err) { console.error(err); res.status(500).json({ error: 'server' }); }
});

module.exports = router;
