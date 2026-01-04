import mongoose from 'mongoose'

const BatchAssignmentSchema = new mongoose.Schema({
  batch_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, enum: ['trainer', 'ta'], required: true },
  assigned_date: { type: Date, default: Date.now },
  end_date: { type: Date },
  status: { type: String, enum: ['pending_approval', 'active', 'completed', 'replaced', 'rejected'], default: 'pending_approval' },
  notes: { type: String }
}, { timestamps: true })

export default mongoose.model('BatchAssignment', BatchAssignmentSchema)
