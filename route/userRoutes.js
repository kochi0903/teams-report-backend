import express from 'express'
import { body } from 'express-validator'
import { getProfile, updateProfile } from '../controllers/userController.js'
import auth from '../middleware/auth.js'

const router = express.Router()

router.get('/profile', auth, getProfile)

router.put('/profile',
  auth,
  [
    body('first_name').optional().isString().isLength({ min: 1 }).withMessage('first_name must be a non-empty string'),
    body('last_name').optional().isString(),
    body('phone').optional().isMobilePhone().withMessage('Invalid phone number')
  ],
  updateProfile
)

export default router
