import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import UserModel from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'
import { successResponse, errorResponse } from '../utils/response.js'
import { validationResult } from 'express-validator'

// Controller contract:
// - signup: { email, password, firstName, lastName, phone, role }
// - login: { email, password }

export const signup = asyncHandler(async (req, res) => {
  // use express-validator's result if any validators were attached
  const errors = validationResult(req)
  if (!errors.isEmpty()) return errorResponse(res, 422, 'Validation failed', 'VALIDATION_ERROR', { errors: errors.array() })

  const { email, password, first_name, last_name, phone, role } = req.body

  if (!email || !password) {
    return errorResponse(res, 422, 'Email and password are required')
  }

  const existing = await UserModel.findOne({ email })
  if (existing) return errorResponse(res, 409, 'User already exists')

  const hashed = await bcrypt.hash(password, 10)

  const user = await UserModel.create({
    email,
    password_hash: hashed,
    first_name,
    last_name,
    phone,
    role
  })

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY_ACCESS_TOKEN, { expiresIn: '7d' })

  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  })

  return successResponse(res, 201, 'User created', { userId: user._id, token })
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) return errorResponse(res, 422, 'Email and password are required')

  const user = await UserModel.findOne({ email })
  if (!user) return errorResponse(res, 401, 'Invalid credentials')

  const match = await bcrypt.compare(password, user.password_hash)
  if (!match) return errorResponse(res, 401, 'Invalid credentials')

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY_ACCESS_TOKEN, { expiresIn: '7d' })

  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  })

  return successResponse(res, 200, 'Login successful', { userId: user._id, role: user.role, token })
})
