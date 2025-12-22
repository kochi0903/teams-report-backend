import Upskill from '../models/Upskill.js'
import asyncHandler from '../utils/asyncHandler.js'

export const createUpskill = asyncHandler(async (req, res) => {
  const upskill = await Upskill.create(req.body)
  res.status(201).json({ success: true, data: upskill })
})

export const getUpskillsByUser = asyncHandler(async (req, res) => {
  const filter = { user_id: req.params.userId }
  if (req.query.status) filter.status = req.query.status
  if (req.query.category) filter.category = req.query.category
  const upskills = await Upskill.find(filter)
  res.json({ success: true, data: upskills })
})

export const getAllUpskills = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.status) filter.status = req.query.status
  const upskills = await Upskill.find(filter)
  res.json({ success: true, data: upskills, count: upskills.length })
})

export const updateUpskill = asyncHandler(async (req, res) => {
  const upskill = await Upskill.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json({ success: true, data: upskill })
})

export const deleteUpskill = asyncHandler(async (req, res) => {
  await Upskill.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Upskill record deleted' })
})
