import mongoose from 'mongoose';
const { Schema } = mongoose;

const auditLogSchema = new Schema({
  admin_id: { type: Schema.Types.ObjectId, ref: 'User' },
  action_type: { type: String },
  entity_type: { type: String },
  entity_id: { type: String },
  old_value: { type: String },
  new_value: { type: String },
  reason: { type: String },
}, { timestamps: { createdAt: 'created_at', updatedAt: false } });

export default mongoose.models.AuditLog || mongoose.model('AuditLog', auditLogSchema);
