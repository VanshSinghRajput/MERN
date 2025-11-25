const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AssignmentSchema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: 'Course' },
  title: String,
  description: String,
  dueDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Assignment', AssignmentSchema);
