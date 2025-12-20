import express from 'express'
import { body, param } from 'express-validator'
import { createSetting, listSettings, updateSetting } from '../controllers/adminController.js'
import auth from '../middleware/auth.js'
import { requireRole, auditMiddleware } from '../middleware/Admin.js'
import { validatePlatformSettings } from '../middleware/validateSettings.js'
import { getAuditLogs } from '../services/auditService.js'

/**
 * @swagger
 * components:
 *   schemas:
 *     PlatformSetting:
 *       type: object
 *       required:
 *         - setting_key
 *         - setting_value
 *         - data_type
 *       properties:
 *         setting_key:
 *           type: string
 *           description: Unique identifier for the setting
 *         setting_value:
 *           type: string
 *           description: Value of the setting
 *         data_type:
 *           type: string
 *           description: Type of the setting value (number, boolean, string, json)
 *     AuditLog:
 *       type: object
 *       properties:
 *         admin_id:
 *           type: string
 *           description: ID of the admin who performed the action
 *         action_type:
 *           type: string
 *           description: Type of action performed
 *         entity_type:
 *           type: string
 *           description: Type of entity affected
 *         entity_id:
 *           type: string
 *           description: ID of the affected entity
 *         old_value:
 *           type: string
 *           description: Previous value before change
 *         new_value:
 *           type: string
 *           description: New value after change
 *         reason:
 *           type: string
 *           description: Reason for the change
 */

const router = express.Router()

/**
 * @swagger
 * /api/admin/settings:
 *   post:
 *     tags:
 *       - Platform Settings
 *     summary: Create a new platform setting
 *     security:
 *       - bearerAuth: []
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               settings:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/PlatformSetting'
 *     responses:
 *       200:
 *         description: Setting created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Insufficient permissions
 */
router.post('/settings', 
    auth,
    requireRole('admin'),
    validatePlatformSettings,
    auditMiddleware('create', 'platform_setting'),
    createSetting
)

/**
 * @swagger
 * /api/admin/settings:
 *   get:
 *     tags:
 *       - Platform Settings
 *     summary: List all platform settings
 *     security:
 *       - bearerAuth: []
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: List of settings
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PlatformSetting'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Insufficient permissions
 */
router.get('/settings',
    auth,
    requireRole('admin'),
    listSettings
)

/**
 * @swagger
 * /api/admin/settings/{configId}:
 *   put:
 *     tags:
 *       - Platform Settings
 *     summary: Update a platform setting
 *     security:
 *       - bearerAuth: []
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: configId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the setting to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               settings:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/PlatformSetting'
 *     responses:
 *       200:
 *         description: Setting updated successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Setting not found
 */
router.put('/settings/:configId',
    auth,
    requireRole('admin'),
    [param('configId').isMongoId().withMessage('Invalid id')],
    validatePlatformSettings,
    auditMiddleware('update', 'platform_setting'),
    updateSetting
)

/**
 * @swagger
 * /api/admin/audit-logs:
 *   get:
 *     tags:
 *       - Audit Logs
 *     summary: Get audit logs with filters
 *     security:
 *       - bearerAuth: []
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: adminId
 *         schema:
 *           type: string
 *         description: Filter by admin ID
 *       - in: query
 *         name: actionType
 *         schema:
 *           type: string
 *         description: Filter by action type
 *       - in: query
 *         name: entityType
 *         schema:
 *           type: string
 *         description: Filter by entity type
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by start date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by end date
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *         description: Number of records to return
 *       - in: query
 *         name: skip
 *         schema:
 *           type: integer
 *           default: 0
 *         description: Number of records to skip
 *     responses:
 *       200:
 *         description: List of audit logs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/AuditLog'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Insufficient permissions
 *       500:
 *         description: Server error
 */
router.get('/audit-logs',
    auth,
    requireRole('admin'),
    async (req, res) => {
        try {
            const { 
                adminId, actionType, entityType, 
                startDate, endDate, 
                limit, skip 
            } = req.query;

            const logs = await getAuditLogs({
                adminId, actionType, entityType,
                startDate, endDate,
                limit: Number(limit) || 50,
                skip: Number(skip) || 0
            });

            res.json({
                success: true,
                data: logs
            });
        } catch (error) {
            res.status(500).json({
                message: "Error fetching audit logs",
                error: true,
                success: false
            });
        }
    }
)

export default router
