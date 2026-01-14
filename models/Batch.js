import mongoose from 'mongoose'

const BatchSchema = new mongoose.Schema({
  batch_name: { type: String, required: true },
  batch_code: { type: String, required: true, unique: true },
  training_name: { type: String },
  client_name: { type: String },
  tech_stack: { type: String },
  start_date: { type: Date, required: true },
  end_date: { type: Date, required: true },
  status: { type: String, enum: ['upcoming', 'active', 'completed', 'archived'], default: 'upcoming' },
  trainer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ta_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  team_leader_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  description: { type: String },
  max_students: { type: Number, default: 30 },
  is_active: { type: Boolean, default: true }
}, { timestamps: true })

export default mongoose.model('Batch', BatchSchema)
