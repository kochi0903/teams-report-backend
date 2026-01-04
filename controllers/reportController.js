import Report from '../models/Report.js'
import asyncHandler from '../utils/asyncHandler.js'
import { successResponse, errorResponse } from '../utils/response.js'

export const createReport = asyncHandler(async (req, res) => {
  const report = await Report.create(req.body)
  return successResponse(res, 201, 'Report created', { report })
})

export const getReportsByBatch = asyncHandler(async (req, res) => {
  const filter = { batch_id: req.params.batchId }
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.training_type) filter.training_type = req.query.training_type
  if (req.query.review_status) filter.review_status = req.query.review_status
  
  const reports = await Report.find(filter)
    .populate('submitted_by', 'first_name last_name email')
    .populate('reviewed_by', 'first_name last_name email')
    .sort({ report_date: -1 })
  
  return successResponse(res, 200, 'Reports fetched', { reports, count: reports.length })
})

export const getReportsByUser = asyncHandler(async (req, res) => {
  const filter = { submitted_by: req.params.userId }
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.training_type) filter.training_type = req.query.training_type
  if (req.query.start_date || req.query.end_date) {
    filter.report_date = {}
    if (req.query.start_date) filter.report_date.$gte = new Date(req.query.start_date)
    if (req.query.end_date) filter.report_date.$lte = new Date(req.query.end_date)
  }
  
  const reports = await Report.find(filter)
    .populate('batch_id', 'batch_name batch_code')
    .populate('reviewed_by', 'first_name last_name email')
    .sort({ report_date: -1 })
  
  return successResponse(res, 200, 'User reports fetched', { reports, count: reports.length })
})

export const getReportById = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id)
    .populate('submitted_by', 'first_name last_name email')
    .populate('reviewed_by', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')
  
  if (!report) return errorResponse(res, 404, 'Report not found')
  return successResponse(res, 200, 'Report fetched', { report })
})

export const updateReport = asyncHandler(async (req, res) => {
  const report = await Report.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .populate('submitted_by', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')
  
  if (!report) return errorResponse(res, 404, 'Report not found')
  return successResponse(res, 200, 'Report updated', { report })
})

export const deleteReport = asyncHandler(async (req, res) => {
  const report = await Report.findByIdAndDelete(req.params.id)
  if (!report) return errorResponse(res, 404, 'Report not found')
  return successResponse(res, 200, 'Report deleted')
})

export const reviewReport = asyncHandler(async (req, res) => {
  const { review_status, review_comments, reviewed_by } = req.body
  
  const report = await Report.findByIdAndUpdate(
    req.params.id, 
    {
      review_status,
      review_comments,
      reviewed_by,
      reviewed_at: new Date()
    }, 
    { new: true }
  )
    .populate('submitted_by', 'first_name last_name email')
    .populate('reviewed_by', 'first_name last_name email')
  
  if (!report) return errorResponse(res, 404, 'Report not found')
  return successResponse(res, 200, 'Report reviewed', { report })
})

export const getPendingReports = asyncHandler(async (req, res) => {
  const filter = { review_status: 'pending' }
  if (req.query.team_leader_id) filter.team_leader_id = req.query.team_leader_id
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.training_type) filter.training_type = req.query.training_type
  
  const reports = await Report.find(filter)
    .populate('submitted_by', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')
    .sort({ report_date: -1 })
  
  return successResponse(res, 200, 'Pending reports fetched', { reports, count: reports.length })
})

export const reportsByDateRange = asyncHandler(async (req, res) => {
  const { start_date, end_date, batch_id, training_type } = req.query
  const filter = {}
  
  if (start_date || end_date) {
    filter.report_date = {}
    if (start_date) filter.report_date.$gte = new Date(start_date)
    if (end_date) filter.report_date.$lte = new Date(end_date)
  }
  
  if (batch_id) filter.batch_id = batch_id
  if (training_type) filter.training_type = training_type
  
  const reports = await Report.find(filter)
    .populate('submitted_by', 'first_name last_name email')
    .populate('batch_id', 'batch_name batch_code')
    .sort({ report_date: -1 })
  
  return successResponse(res, 200, 'Reports in date range fetched', { reports })
})

export const getMyReports = asyncHandler(async (req, res) => {
  const filter = { submitted_by: req.userId }
  if (req.query.report_type) filter.report_type = req.query.report_type
  if (req.query.training_type) filter.training_type = req.query.training_type
  if (req.query.review_status) filter.review_status = req.query.review_status
  
  const reports = await Report.find(filter)
    .populate('batch_id', 'batch_name batch_code')
    .populate('reviewed_by', 'first_name last_name email')
    .sort({ report_date: -1 })
  
  return successResponse(res, 200, 'My reports fetched', { reports, count: reports.length })
})

export const getOverdueReports = asyncHandler(async (req, res) => {
  // Reports that should have been submitted but haven't
  return successResponse(res, 200, 'Overdue reports fetched', { reports: [] })
})
