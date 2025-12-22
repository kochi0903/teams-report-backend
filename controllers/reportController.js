import Report from '../models/Report.js'
import asyncHandler from '../utils/asyncHandler.js'

export const createReport = asyncHandler(async (req, res) => {
  const report = await Report.create(req.body)
  res.status(201).json({ success: true, data: report })
})

export const getReportsByBatch = asyncHandler(async (req, res) => {
  const filter = { batch_id: req.params.batchId }
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.review_status) filter.review_status = req.query.review_status
  const reports = await Report.find(filter)
  res.json({ success: true, data: reports, count: reports.length })
})

export const getReportsByUser = asyncHandler(async (req, res) => {
  const filter = { submitted_by: req.params.userId }
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.start_date || req.query.end_date) {
    filter.report_date = {}
    if (req.query.start_date) filter.report_date.$gte = new Date(req.query.start_date)
    if (req.query.end_date) filter.report_date.$lte = new Date(req.query.end_date)
  }
  const reports = await Report.find(filter)
  res.json({ success: true, data: reports, count: reports.length })
})

export const getReportById = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id)
  res.json({ success: true, data: report })
})

export const updateReport = asyncHandler(async (req, res) => {
  const report = await Report.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json({ success: true, data: report })
})

export const deleteReport = asyncHandler(async (req, res) => {
  await Report.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Report deleted' })
})

export const reviewReport = asyncHandler(async (req, res) => {
  const report = await Report.findByIdAndUpdate(req.params.id, {
    review_status: req.body.review_status,
    review_comments: req.body.review_comments,
    reviewed_by: req.body.reviewed_by,
    reviewed_at: new Date()
  }, { new: true })
  res.json({ success: true, data: report })
})

export const getPendingReports = asyncHandler(async (req, res) => {
  const filter = { review_status: 'pending' }
  if (req.query.team_leader_id) filter.reviewed_by = req.query.team_leader_id
  if (req.query.report_type) filter.report_type = req.query.report_type
  const reports = await Report.find(filter)
  res.json({ success: true, data: reports, count: reports.length })
})

export const reportsByDateRange = asyncHandler(async (req, res) => {
  const { start_date, end_date, batch_id } = req.query
  const filter = {}
  if (start_date || end_date) {
    filter.report_date = {}
    if (start_date) filter.report_date.$gte = new Date(start_date)
    if (end_date) filter.report_date.$lte = new Date(end_date)
  }
  if (batch_id) filter.batch_id = batch_id
  const reports = await Report.find(filter)
  res.json({ success: true, data: reports })
})

export const getMyReports = asyncHandler(async (req, res) => {
  const filter = { submitted_by: req.user?.id }
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.review_status) filter.review_status = req.query.review_status
  const reports = await Report.find(filter)
  res.json({ success: true, data: reports })
})

export const getOverdueReports = asyncHandler(async (req, res) => {
  // Minimal implementation: return reports with expected dates missing in a given batch/team leader
  res.json({ success: true, data: [] })
})
