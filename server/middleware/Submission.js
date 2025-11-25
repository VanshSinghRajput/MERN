const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SubmissionSchema = new Schema({
  assignment: { type: Schema.Types.ObjectId, ref: 'Assignment' },
  student: { type: Schema.Types.ObjectId, ref: 'User' },
  filename: String,
  filepath: String,
  submitDate: { type: Date, default: Date.now },
  marks: { type: Number, default: null },
  remark: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Submission', SubmissionSchema);
