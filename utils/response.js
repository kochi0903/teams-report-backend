export function successResponse(res, status = 200, message = 'Operation successful', data = {}) {
  return res.status(status).json({
    success: true,
    message,
    data
  })
}

export function errorResponse(res, status = 500, message = 'Internal error', errorCode = 'INTERNAL_ERROR', details = {}) {
  return res.status(status).json({
    success: false,
    message,
    errorCode,
    details
  })
}
