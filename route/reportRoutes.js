import express from 'express'
import { body } from 'express-validator'
import * as controller from '../controllers/reportController.js'
import auth from '../middleware/auth.js'
import roleGuard from '../middleware/roleGuard.js'

const router = express.Router()

// Create report (Trainer/TA only)
router.post('/', 
  auth,
  roleGuard('trainer', 'ta'),
  [
    body('batch_id').notEmpty().withMessage('batch_id is required'),
    body('report_type').isIn(['daily', 'weekly']).withMessage('Invalid report_type'),
    body('training_type').isIn(['training', 'non_training']).withMessage('Invalid training_type'),
    body('report_date').notEmpty().withMessage('report_date is required')
  ],
  controller.createReport
)

// Get reports by batch
router.get('/batch/:batchId', 
  auth,
  controller.getReportsByBatch
)

// Get reports by user
router.get('/user/:userId', 
  auth,
  controller.getReportsByUser
)

// Get pending reports for review (Team Leader)
router.get('/pending-review',
  auth,
  roleGuard('teamLeader'),
  controller.getPendingReports
)

// Get reports in date range
router.get('/date-range',
  auth,
  controller.reportsByDateRange
)

// Get my reports
router.get('/my-reports',
  auth,
  controller.getMyReports
)

// Get report by ID
router.get('/:id', 
  auth,
  controller.getReportById
)

// Update report
router.put('/:id',
  auth,
  roleGuard('trainer', 'ta'),
  controller.updateReport
)

// Delete report
router.delete('/:id',
  auth,
  roleGuard('trainer', 'ta'),
  controller.deleteReport
)

// Review report (Team Leader only)
router.patch('/:id/review',
  auth,
  roleGuard('teamLeader'),
  [
    body('review_status').isIn(['reviewed', 'needs_revision']).withMessage('Invalid review_status'),
    body('review_comments').optional().isString()
  ],
  controller.reviewReport
)

// Get overdue reports
router.get('/overdue',
  auth,
  roleGuard('teamLeader', 'manager'),
  controller.getOverdueReports
)

export default router
