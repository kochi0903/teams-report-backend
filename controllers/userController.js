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
  const { role, is_active, page = 1, limit = 10 } = req.query
  const filter = {}
  
  if (role) filter.role = role
  if (is_active !== undefined) filter.is_active = is_active === 'true'
  
  const skip = (page - 1) * limit
  const users = await UserModel.find(filter)
    .select('-password_hash -refresh_token')
    .skip(skip)
    .limit(parseInt(limit))
  
  const total = await UserModel.countDocuments(filter)
  return successResponse(res, 200, 'Users fetched', { users, total, page, limit })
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
