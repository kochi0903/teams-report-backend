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
