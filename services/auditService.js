import AuditLog from '../models/AuditLog.js';

export const logAdminAction = async ({
  adminId,
  actionType,
  entityType,
  entityId,
  oldValue,
  newValue,
  reason
}) => {
  try {
    const auditLog = new AuditLog({
      admin_id: adminId,
      action_type: actionType,
      entity_type: entityType,
      entity_id: entityId,
      old_value: oldValue ? JSON.stringify(oldValue) : null,
      new_value: newValue ? JSON.stringify(newValue) : null,
      reason
    });
    
    await auditLog.save();
    return auditLog;
  } catch (error) {
    console.error('Error creating audit log:', error);
    throw error;
  }
};

export const getAuditLogs = async ({
  adminId = null,
  actionType = null,
  entityType = null,
  startDate = null,
  endDate = null,
  limit = 50,
  skip = 0
}) => {
  try {
    const query = {};
    if (adminId) query.admin_id = adminId;
    if (actionType) query.action_type = actionType;
    if (entityType) query.entity_type = entityType;
    if (startDate || endDate) {
      query.created_at = {};
      if (startDate) query.created_at.$gte = new Date(startDate);
      if (endDate) query.created_at.$lte = new Date(endDate);
    }

    const logs = await AuditLog.find(query)
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit)
      .populate('admin_id', 'name email');

    return logs;
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    throw error;
  }
};