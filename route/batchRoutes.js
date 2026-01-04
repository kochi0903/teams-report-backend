import express from 'express'
import { body } from 'express-validator'
import * as controller from '../controllers/batchController.js'
import auth from '../middleware/auth.js'
import roleGuard from '../middleware/roleGuard.js'

const router = express.Router()

// Batch CRUD (Manager only)
router.post('/', 
  auth, 
  roleGuard('manager'),
  [
    body('batch_name').notEmpty().withMessage('batch_name is required'),
    body('batch_code').notEmpty().withMessage('batch_code is required'),
    body('start_date').notEmpty().withMessage('start_date is required'),
    body('end_date').notEmpty().withMessage('end_date is required'),
    body('trainer_id').notEmpty().withMessage('trainer_id is required'),
    body('ta_id').notEmpty().withMessage('ta_id is required')
  ],
  controller.createBatch
)

router.get('/', auth, controller.getBatches)
router.get('/:id', auth, controller.getBatchById)

router.put('/:id', 
  auth, 
  roleGuard('manager'),
  controller.updateBatch
)

router.delete('/:id', 
  auth, 
  roleGuard('manager'),
  controller.deleteBatch
)

router.patch('/:id/complete', 
  auth, 
  roleGuard('manager'),
  controller.completeBatch
)

// User batch endpoints
router.get('/user/:userId', auth, controller.getBatchesByUser)

// Enrollment endpoints (Trainer/TA)
router.post('/enroll',
  auth,
  roleGuard('trainer', 'ta'),
  [
    body('batch_id').notEmpty().withMessage('batch_id is required'),
    body('user_id').notEmpty().withMessage('user_id is required'),
    body('role').isIn(['trainer', 'ta']).withMessage('Invalid role')
  ],
  controller.enrollUserInBatch
)

// Approval endpoints (Team Leader)
router.get('/:batch_id/pending-enrollments', 
  auth, 
  roleGuard('teamLeader'),
  controller.getPendingEnrollments
)

router.patch('/approval/:assignment_id/approve',
  auth,
  roleGuard('teamLeader'),
  controller.approveEnrollment
)

router.patch('/approval/:assignment_id/reject',
  auth,
  roleGuard('teamLeader'),
  controller.rejectEnrollment
)

// Batch assignments
router.get('/:batch_id/assignments', 
  auth,
  controller.getBatchAssignments
)

export default router
