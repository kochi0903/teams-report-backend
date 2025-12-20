export default function roleGuard(allowedRoles = [], allowHigher = false) {
  const hierarchy = ['customer', 'vendor', 'accountant', 'admin', 'superadmin']

  return async function (req, res, next) {
    try {
      const user = req.user
      if (!user) return res.status(401).json({ success: false, message: 'Provide token' })

      const userRole = String(user.role).toLowerCase()

      if (allowHigher && typeof allowedRoles === 'string') {
        const minRole = allowedRoles.toLowerCase()
        const minIndex = hierarchy.indexOf(minRole)
        const userIndex = hierarchy.indexOf(userRole)
        if (minIndex === -1) return res.status(500).json({ success: false, message: 'Invalid role configuration' })
        if (userIndex < minIndex) return res.status(403).json({ success: false, message: 'Forbidden - insufficient permissions' })
        return next()
      }

      const allowed = Array.isArray(allowedRoles) ? allowedRoles.map(r => String(r).toLowerCase()) : [String(allowedRoles).toLowerCase()]
      if (!allowed.includes(userRole)) {
        return res.status(403).json({ success: false, message: 'Forbidden - insufficient permissions' })
      }

      return next()
    } catch (err) {
      next(err)
    }
  }
}
