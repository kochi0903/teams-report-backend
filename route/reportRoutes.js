import express from 'express'
import * as controller from '../controllers/reportController.js'

const router = express.Router()

router.post('/', controller.createReport)
router.get('/batch/:batchId', controller.getReportsByBatch)
router.get('/user/:userId', controller.getReportsByUser)
router.get('/pending-review', controller.getPendingReports)
router.get('/date-range', controller.reportsByDateRange)
router.get('/my-reports', controller.getMyReports)
router.get('/:id', controller.getReportById)
router.put('/:id', controller.updateReport)
router.delete('/:id', controller.deleteReport)
router.patch('/:id/review', controller.reviewReport)
router.get('/overdue', controller.getOverdueReports)

export default router
