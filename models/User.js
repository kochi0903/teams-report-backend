import mongoose from 'mongoose';
const { Schema } = mongoose;

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - email
 *         - password_hash
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the user
 *         email:
 *           type: string
 *           format: email
 *           description: User's email address (unique)
 *         password_hash:
 *           type: string
 *           description: Hashed password
 *         first_name:
 *           type: string
 *           description: User's first name
 *         last_name:
 *           type: string
 *           description: User's last name
 *         phone:
 *           type: string
 *           description: User's phone number
 *         role:
 *           type: string
 *           enum: [customer, vendor, admin, accountant]
 *           default: customer
 *           description: User's role in the system
 *         refresh_token:
 *           type: string
 *           description: Token used for refresh flow
 *         is_active:
 *           type: boolean
 *           default: true
 *           description: Whether the user account is active
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: Timestamp of when the user was created
 *         updated_at:
 *           type: string
 *           format: date-time
 *           description: Timestamp of when the user was last updated
 */
const userSchema = new Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password_hash: { type: String, required: true },
    first_name: { type: String },
    last_name: { type: String },
    phone: { type: String },
    role: { type: String, enum: ['trainer', 'ta', 'teamLeader', 'manager'], default: 'ta' },
    // token used by refresh flow
    refresh_token: { type: String },
    is_active: { type: Boolean, default: true },
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

export default mongoose.models.User || mongoose.model('User', userSchema);
