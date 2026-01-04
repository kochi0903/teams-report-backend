import Batch from '../models/Batch.js'
import BatchAssignment from '../models/BatchAssignment.js'
import asyncHandler from '../utils/asyncHandler.js'
import { successResponse, errorResponse } from '../utils/response.js'

export const createBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.create(req.body)
  return successResponse(res, 201, 'Batch created', { batch })
})

export const getBatches = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.status) filter.status = req.query.status
  if (req.query.trainer_id) filter.trainer_id = req.query.trainer_id
  if (req.query.is_active !== undefined) filter.is_active = req.query.is_active === 'true'
  
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  const skip = (page - 1) * limit

  const batches = await Batch.find(filter)
    .populate('trainer_id', 'first_name last_name email')
    .populate('ta_id', 'first_name last_name email')
    .populate('team_leader_id', 'first_name last_name email')
    .skip(skip)
    .limit(limit)
    .sort({ created_at: -1 })

  const total = await Batch.countDocuments(filter)
  return successResponse(res, 200, 'Batches fetched', { batches, total, page, limit })
})

export const getBatchById = asyncHandler(async (req, res) => {
  const batch = await Batch.findById(req.params.id)
    .populate('trainer_id', 'first_name last_name email')
    .populate('ta_id', 'first_name last_name email')
    .populate('team_leader_id', 'first_name last_name email')
  
  if (!batch) return errorResponse(res, 404, 'Batch not found')
  return successResponse(res, 200, 'Batch fetched', { batch })
})

export const updateBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .populate('trainer_id', 'first_name last_name email')
    .populate('ta_id', 'first_name last_name email')
    .populate('team_leader_id', 'first_name last_name email')
  
  if (!batch) return errorResponse(res, 404, 'Batch not found')
  return successResponse(res, 200, 'Batch updated', { batch })
})

export const deleteBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndDelete(req.params.id)
  if (!batch) return errorResponse(res, 404, 'Batch not found')
  return successResponse(res, 200, 'Batch deleted')
})

export const getBatchesByUser = asyncHandler(async (req, res) => {
  const batches = await Batch.find({ $or: [{ trainer_id: req.params.userId }, { ta_id: req.params.userId }] })
    .populate('trainer_id', 'first_name last_name email')
    .populate('ta_id', 'first_name last_name email')
    .populate('team_leader_id', 'first_name last_name email')
  
  return successResponse(res, 200, 'User batches fetched', { batches })
})

export const completeBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, { status: 'completed' }, { new: true })
    .populate('trainer_id', 'first_name last_name email')
    .populate('ta_id', 'first_name last_name email')
    .populate('team_leader_id', 'first_name last_name email')
  
  if (!batch) return errorResponse(res, 404, 'Batch not found')
  return successResponse(res, 200, 'Batch completed', { batch })
})

// Enroll user into batch (Trainer/TA)
export const enrollUserInBatch = asyncHandler(async (req, res) => {
  const { batch_id, user_id, role } = req.body

  if (!['trainer', 'ta'].includes(role)) {
    return errorResponse(res, 400, 'Invalid role for enrollment')
  }

  // Check if batch exists
  const batch = await Batch.findById(batch_id)
  if (!batch) return errorResponse(res, 404, 'Batch not found')

  // Check if assignment already exists
  const existingAssignment = await BatchAssignment.findOne({ batch_id, user_id, role, status: 'active' })
  if (existingAssignment) return errorResponse(res, 400, 'User already enrolled in this batch with this role')

  // Create assignment
  const assignment = await BatchAssignment.create({
    batch_id,
    user_id,
    role,
    status: 'pending_approval'
  })

  return successResponse(res, 201, 'Enrollment request created', { assignment })
})

// Get pending enrollments for batch (Team Leader)
export const getPendingEnrollments = asyncHandler(async (req, res) => {
  const { batch_id } = req.params
  
  const assignments = await BatchAssignment.find({ batch_id, status: 'pending_approval' })
    .populate('user_id', 'first_name last_name email phone')
    .populate('batch_id', 'batch_name batch_code')

  return successResponse(res, 200, 'Pending enrollments fetched', { assignments })
})

// Approve enrollment (Team Leader)
export const approveEnrollment = asyncHandler(async (req, res) => {
  const { assignment_id } = req.params
  const { approval_notes } = req.body

  const assignment = await BatchAssignment.findByIdAndUpdate(
    assignment_id,
    { status: 'active', notes: approval_notes },
    { new: true }
  )
    .populate('user_id', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')

  if (!assignment) return errorResponse(res, 404, 'Assignment not found')
  return successResponse(res, 200, 'Enrollment approved', { assignment })
})

// Reject enrollment (Team Leader)
export const rejectEnrollment = asyncHandler(async (req, res) => {
  const { assignment_id } = req.params
  const { rejection_reason } = req.body

  const assignment = await BatchAssignment.findByIdAndUpdate(
    assignment_id,
    { status: 'rejected', notes: rejection_reason },
    { new: true }
  )
    .populate('user_id', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')

  if (!assignment) return errorResponse(res, 404, 'Assignment not found')
  return successResponse(res, 200, 'Enrollment rejected', { assignment })
})

// Get batch assignments
export const getBatchAssignments = asyncHandler(async (req, res) => {
  const { batch_id } = req.params
  const { status } = req.query

  const filter = { batch_id }
  if (status) filter.status = status

  const assignments = await BatchAssignment.find(filter)
    .populate('user_id', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')
    .sort({ assigned_date: -1 })

  return successResponse(res, 200, 'Batch assignments fetched', { assignments })
})
