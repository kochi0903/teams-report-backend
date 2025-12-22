import BatchAssignment from '../models/BatchAssignment.js'
import asyncHandler from '../utils/asyncHandler.js'

export const createAssignment = asyncHandler(async (req, res) => {
  const assignment = await BatchAssignment.create(req.body)
  res.status(201).json({ success: true, data: assignment })
})

export const getAssignmentsByBatch = asyncHandler(async (req, res) => {
  const assignments = await BatchAssignment.find({ batch_id: req.params.batchId })
  res.json({ success: true, data: assignments })
})

export const getAssignmentsByUser = asyncHandler(async (req, res) => {
  const filter = { user_id: req.params.userId }
  if (req.query.status) filter.status = req.query.status
  const assignments = await BatchAssignment.find(filter)
  res.json({ success: true, data: assignments })
})

export const updateAssignment = asyncHandler(async (req, res) => {
  const assignment = await BatchAssignment.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json({ success: true, data: assignment })
})

export const replaceAssignment = asyncHandler(async (req, res) => {
  const old = await BatchAssignment.findById(req.params.id)
  if (!old) return res.status(404).json({ success: false, message: 'Not found' })
  old.status = 'replaced'
  await old.save()
  const newAssignment = await BatchAssignment.create({
    batch_id: old.batch_id,
    user_id: req.body.new_user_id,
    role: old.role,
    notes: req.body.reason
  })
  res.json({ success: true, data: { old, new: newAssignment } })
})
