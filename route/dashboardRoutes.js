import express from 'express'
import * as controller from '../controllers/dashboardController.js'

const router = express.Router()

router.get('/manager/:managerId', controller.getManagerDashboard)
router.get('/team-leader/:teamLeaderId', controller.getTeamLeaderDashboard)
router.get('/batch-stats', controller.getBatchStats)
router.get('/report-analytics', controller.getReportAnalytics)

export default router
