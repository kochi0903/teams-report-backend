import UserModel from "../models/User.js";
import { logAdminAction } from "../services/auditService.js";

const ROLE_HIERARCHY = {
    'superadmin': 4,
    'admin': 3,
    'accountant': 2,
    'vendor': 1,
    'customer': 0
};

export const requireRole = (minimumRole) => {
    return async (req, res, next) => {
        try {
            const userId = req.userId;
            const user = await UserModel.findById(userId);

            if (!user) {
                return res.status(401).json({
                    message: "User not found",
                    error: true,
                    success: false
                });
            }

            const userRoleLevel = ROLE_HIERARCHY[user.role.toLowerCase()] || 0;
            const requiredRoleLevel = ROLE_HIERARCHY[minimumRole.toLowerCase()];

            if (userRoleLevel < requiredRoleLevel) {
                return res.status(403).json({
                    message: "Insufficient permissions",
                    error: true,
                    success: false
                });
            }

            // Add user role to request for audit logging
            req.userRole = user.role;
            next();
        } catch (error) {
            return res.status(500).json({
                message: "Error checking permissions",
                error: true,
                success: false
            });
        }
    };
};

export const auditMiddleware = (actionType, entityType) => {
    return async (req, res, next) => {
        const originalJson = res.json;
        res.json = async function(data) {
            try {
                if (data.success) {
                    await logAdminAction({
                        adminId: req.userId,
                        actionType,
                        entityType,
                        entityId: req.params.id || 'N/A',
                        oldValue: req.body.oldValue,
                        newValue: req.body.newValue,
                        reason: req.body.reason || 'N/A'
                    });
                }
            } catch (error) {
                console.error('Error logging admin action:', error);
            }
            originalJson.call(this, data);
        };
        next();
    };
};

// For backward compatibility
export const admin = requireRole('admin');