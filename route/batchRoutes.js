import express from 'express'
import * as controller from '../controllers/batchController.js'

const router = express.Router()

router.post('/', controller.createBatch)
router.get('/', controller.getBatches)
router.get('/user/:userId', controller.getBatchesByUser)
router.get('/:id', controller.getBatchById)
router.put('/:id', controller.updateBatch)
router.delete('/:id', controller.deleteBatch)
router.patch('/:id/complete', controller.completeBatch)

export default router
