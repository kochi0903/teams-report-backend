import { errorResponse } from '../utils/response.js'

export default function errorHandler(err, req, res, next) {
  // Log the error for later debugging; in production, integrate with a logger
  console.error(err)

  if (res.headersSent) return next(err)

  // If the handler set a status, propagate it
  const status = err.status || 500
  const message = err.message || 'Internal Server Error'

  return errorResponse(res, status, message)
}
