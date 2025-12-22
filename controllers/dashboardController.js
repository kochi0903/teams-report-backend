import Batch from '../models/Batch.js'
import Report from '../models/Report.js'
import User from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'

export const getManagerDashboard = asyncHandler(async (req, res) => {
  const managerId = req.params.managerId
  const total_team_leaders = await User.countDocuments({ role: 'teamLeader', manager_id: managerId })
  const total_trainers = await User.countDocuments({ role: 'trainer', manager_id: managerId })
  const total_tas = await User.countDocuments({ role: 'ta', manager_id: managerId })
  const active_batches = await Batch.countDocuments({ status: 'active' })
  const upcoming_batches = await Batch.countDocuments({ status: 'upcoming' })
  const completed_batches = await Batch.countDocuments({ status: 'completed' })
  res.json({ success: true, data: { total_team_leaders, total_trainers, total_tas, active_batches, upcoming_batches, completed_batches } })
})

export const getTeamLeaderDashboard = asyncHandler(async (req, res) => {
  const teamLeaderId = req.params.teamLeaderId
  const total_trainers = await User.countDocuments({ team_leader_id: teamLeaderId })
  const total_tas = 0
  const active_batches = await Batch.find({ team_leader_id: teamLeaderId, status: 'active' })
  const pending_reports = await Report.countDocuments({ review_status: 'pending' })
  res.json({ success: true, data: { total_trainers, total_tas, active_batches, pending_reports } })
})

export const getBatchStats = asyncHandler(async (req, res) => {
  const { start_date, end_date } = req.query
  const filter = {}
  if (start_date || end_date) {
    filter.start_date = {}
    if (start_date) filter.start_date.$gte = new Date(start_date)
    if (end_date) filter.start_date.$lte = new Date(end_date)
  }
  const total_batches = await Batch.countDocuments(filter)
  const by_status = {
    active: await Batch.countDocuments({ status: 'active' }),
    completed: await Batch.countDocuments({ status: 'completed' }),
    upcoming: await Batch.countDocuments({ status: 'upcoming' })
  }
  res.json({ success: true, data: { total_batches, by_status } })
})

export const getReportAnalytics = asyncHandler(async (req, res) => {
  const { team_leader_id } = req.query
  const total_reports_submitted = await Report.countDocuments()
  const daily_reports = await Report.countDocuments({ report_type: 'daily' })
  const weekly_reports = await Report.countDocuments({ report_type: 'weekly' })
  res.json({ success: true, data: { total_reports_submitted, daily_reports, weekly_reports } })
})
