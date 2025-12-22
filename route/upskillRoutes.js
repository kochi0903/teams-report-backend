import express from 'express'
import * as controller from '../controllers/upskillController.js'

const router = express.Router()

router.post('/', controller.createUpskill)
router.get('/user/:userId', controller.getUpskillsByUser)
router.get('/', controller.getAllUpskills)
router.put('/:id', controller.updateUpskill)
router.delete('/:id', controller.deleteUpskill)

export default router
