import Batch from '../models/Batch.js'
import asyncHandler from '../utils/asyncHandler.js'

export const createBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.create(req.body)
  res.status(201).json({ success: true, data: batch })
})

export const getBatches = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.status) filter.status = req.query.status
  if (req.query.trainer_id) filter.trainer_id = req.query.trainer_id
  const batches = await Batch.find(filter)
  res.json({ success: true, data: batches, count: batches.length })
})

export const getBatchById = asyncHandler(async (req, res) => {
  const batch = await Batch.findById(req.params.id)
  res.json({ success: true, data: batch })
})

export const updateBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json({ success: true, data: batch })
})

export const deleteBatch = asyncHandler(async (req, res) => {
  await Batch.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Batch deleted' })
})

export const getBatchesByUser = asyncHandler(async (req, res) => {
  const batches = await Batch.find({ $or: [{ trainer_id: req.params.userId }, { ta_id: req.params.userId }] })
  res.json({ success: true, data: batches })
})

export const completeBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, { status: 'completed' }, { new: true })
  res.json({ success: true, data: batch })
})
