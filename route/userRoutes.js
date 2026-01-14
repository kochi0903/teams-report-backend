import express from 'express'
import { body } from 'express-validator'
import { getProfile, updateProfile, getAllUsers, getUserById, updateUserRole, deactivateUser, activateUser, resetUserPassword } from '../controllers/userController.js'
import auth from '../middleware/auth.js'
import roleGuard from '../middleware/roleGuard.js'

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

// Manager endpoints for user management
router.get('/', auth, roleGuard('manager'), getAllUsers)
router.get('/:id', auth, roleGuard('manager'), getUserById)

router.put('/:id/role',
  auth,
  roleGuard('manager'),
  [
    body('role').isIn(['trainer', 'ta', 'teamLeader', 'manager']).withMessage('Invalid role'),
    body('team_leader_id').optional().isMongoId().withMessage('Invalid team_leader_id'),
    body('manager_id').optional().isMongoId().withMessage('Invalid manager_id')
  ],
  updateUserRole
)

router.patch('/:id/deactivate', auth, roleGuard('manager'), deactivateUser)
router.patch('/:id/activate', auth, roleGuard('manager'), activateUser)
router.post('/:id/reset-password', auth, roleGuard('manager'), resetUserPassword)

export default router
