import express from 'express'
import * as controller from '../controllers/batchAssignmentController.js'

const router = express.Router()

router.post('/', controller.createAssignment)
router.get('/batch/:batchId', controller.getAssignmentsByBatch)
router.get('/user/:userId', controller.getAssignmentsByUser)
router.put('/:id', controller.updateAssignment)
router.post('/:id/replace', controller.replaceAssignment)

export default router
