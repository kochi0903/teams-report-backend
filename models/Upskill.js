import mongoose from 'mongoose'

const UpskillSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  skill_name: { type: String, required: true },
  category: { type: String, enum: ['technical', 'soft_skill', 'leadership', 'other'] },
  completion_date: { type: Date },
  status: { type: String, enum: ['in_progress', 'completed', 'planned'], default: 'planned' },
  duration_hours: { type: Number },
  notes: { type: String }
}, { timestamps: true })

export default mongoose.model('Upskill', UpskillSchema)
