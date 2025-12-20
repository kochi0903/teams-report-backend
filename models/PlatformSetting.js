import mongoose from 'mongoose';
const { Schema } = mongoose;

const platformSettingSchema = new Schema({
  setting_key: { type: String, required: true, unique: true },
  setting_value: { type: String },
  data_type: { type: String },
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

export default mongoose.models.PlatformSetting || mongoose.model('PlatformSetting', platformSettingSchema);
