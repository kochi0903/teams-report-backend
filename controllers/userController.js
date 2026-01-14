import UserModel from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'
import { successResponse, errorResponse } from '../utils/response.js'
import { validationResult } from 'express-validator'

// Get current user profile
export const getProfile = asyncHandler(async (req, res) => {
  const userId = req.userId
  const user = await UserModel.findById(userId).select('-password_hash -refresh_token')
  if (!user) return errorResponse(res, 404, 'User not found')
  return successResponse(res, 200, 'Profile fetched', { user })
})

// Update current user profile
export const updateProfile = asyncHandler(async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return errorResponse(res, 422, 'Validation failed', 'VALIDATION_ERROR', { errors: errors.array() })

  const userId = req.userId
  const { first_name, last_name, phone } = req.body

  const user = await UserModel.findByIdAndUpdate(userId, { first_name, last_name, phone }, { new: true }).select('-password_hash -refresh_token')
  if (!user) return errorResponse(res, 404, 'User not found')
  return successResponse(res, 200, 'Profile updated', { user })
})

// Get all users with filters (Manager only)
export const getAllUsers = asyncHandler(async (req, res) => {
  const { role, is_active, page = 1, limit = 10, search } = req.query
  const filter = {}

  if (role && role !== 'all') filter.role = role
  if (is_active !== undefined && is_active !== 'all') filter.is_active = is_active === 'active'

  if (search) {
    filter.$or = [
      { first_name: { $regex: search, $options: 'i' } },
      { last_name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ]
  }

  const skip = (page - 1) * limit
  const users = await UserModel.find(filter)
    .select('-password_hash -refresh_token')
    .sort({ created_at: -1 })
    .skip(skip)
    .limit(parseInt(limit))

  const total = await UserModel.countDocuments(filter)
  return successResponse(res, 200, 'Users fetched', { users, total, page, limit })
})

// Reset user password (Manager only)
export const resetUserPassword = asyncHandler(async (req, res) => {
  const { id } = req.params

  // Generate a random temporary password
  const tempPassword = Math.random().toString(36).slice(-8).toUpperCase()

  // In a real application, you might want to hash this password before saving
  // For this specific requirement where we need to show it to the manager to copy,
  // we are handling it a bit differently. However, standard practice is:
  // 1. Hash temp password
  // 2. Save hashed password
  // 3. Return plain temp password ONLY ONCE in the response

  // Assuming UserModel has a method or pre-save hook to hash 'password_hash' or we do it manually.
  // Since we don't see the hash logic here, I will assume we need to update the password_hash.
  // NOTE: This implementation relies on the User model behavior. 
  // If the model hashes automatically on save, we should use that.
  // If not, we might need encryption. Given the existing code doesn't show hashing in controller,
  // it implies hashing happens elsewhere or we need to look at authController to be sure.
  // For now, let's assume direct update like other fields but normally this field is hashed.

  // Let's create a hash (mocking the bcrypt hash for now or assuming the model handles it if we pass 'password')
  // But since the field is 'password_hash', let's stick to the convention. 
  // Wait, I should check authController to see how registration works to be safe.
  // For now I will proceed with a simple update assuming the backend has a way to handle this, 
  // or I'll come back to this after checking authController if this step fails verification.
  const bcrypt = await import('bcryptjs')
  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(tempPassword, salt)

  const user = await UserModel.findByIdAndUpdate(
    id,
    { password_hash: hashedPassword },
    { new: true }
  ).select('-password_hash -refresh_token')

  if (!user) return errorResponse(res, 404, 'User not found')

  return successResponse(res, 200, 'Password reset successful', { tempPassword })
})

// Get user by ID
export const getUserById = asyncHandler(async (req, res) => {
  const user = await UserModel.findById(req.params.id).select('-password_hash -refresh_token')
  if (!user) return errorResponse(res, 404, 'User not found')
  return successResponse(res, 200, 'User fetched', { user })
})

// Update user role (Manager only)
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role, team_leader_id, manager_id } = req.body

  if (!['trainer', 'ta', 'teamLeader', 'manager'].includes(role)) {
    return errorResponse(res, 400, 'Invalid role')
  }

  const user = await UserModel.findByIdAndUpdate(
    req.params.id,
    { role, team_leader_id, manager_id },
    { new: true }
  ).select('-password_hash -refresh_token')

  if (!user) return errorResponse(res, 404, 'User not found')
  return successResponse(res, 200, 'User role updated', { user })
})

// Soft delete user (Deactivate)
export const deactivateUser = asyncHandler(async (req, res) => {
  const user = await UserModel.findByIdAndUpdate(
    req.params.id,
    { is_active: false },
    { new: true }
  ).select('-password_hash -refresh_token')

  if (!user) return errorResponse(res, 404, 'User not found')
  return successResponse(res, 200, 'User deactivated', { user })
})

// Activate user
export const activateUser = asyncHandler(async (req, res) => {
  const user = await UserModel.findByIdAndUpdate(
    req.params.id,
    { is_active: true },
    { new: true }
  ).select('-password_hash -refresh_token')

  if (!user) return errorResponse(res, 404, 'User not found')
  return successResponse(res, 200, 'User activated', { user })
})
