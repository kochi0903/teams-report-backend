import mongoose from 'mongoose'

const AttachmentSchema = new mongoose.Schema({
  file_name: String,
  file_url: String,
  file_type: String
}, { _id: false })

const ReportSchema = new mongoose.Schema({
  batch_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  submitted_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  report_type: { type: String, enum: ['daily', 'weekly'], required: true },
  training_type: { type: String, enum: ['training', 'non_training'], required: true, default: 'training' },
  report_date: { type: Date, required: true },
  submission_date: { type: Date, default: Date.now },
  
  // Training Day Fields
  topics_covered: [String],
  attendance_count: { type: Number },
  absent_students: [String],
  student_performance: { type: String, enum: ['excellent', 'good', 'average', 'needs_improvement'] },
  challenges_faced: { type: String },
  achievements: { type: String },
  action_items: [String],
  next_plan: { type: String },
  
  // Non-Training Day Fields
  reason_no_training: { type: String },
  scheduled_activity: { type: String },
  other_remarks: { type: String },
  
  // Review fields
  reviewed_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  review_status: { type: String, enum: ['pending', 'reviewed', 'needs_revision'], default: 'pending' },
  review_comments: { type: String },
  reviewed_at: { type: Date },
  attachments: [AttachmentSchema],
  is_submitted: { type: Boolean, default: true }
}, { timestamps: true })

export default mongoose.model('Report', ReportSchema)
