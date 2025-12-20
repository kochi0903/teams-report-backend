import jwt from 'jsonwebtoken'
import UserModel from '../models/User.js'
import { errorResponse } from '../utils/response.js'

const auth = async (request, response, next) => {
    try {
        const token = request.cookies?.accessToken || request?.headers?.authorization?.split(' ')[1]
        if (!token) {
            return errorResponse(response, 401, 'Provide token', 'NO_TOKEN')
        }
        // jwt.verify throws on invalid/expired tokens
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY_ACCESS_TOKEN)
        if (!decoded || !decoded.id) {
            return errorResponse(response, 401, 'Unauthorized access', 'INVALID_TOKEN')
        }
        request.userId = decoded.id
        // Attach user object for downstream middleware/controllers to avoid duplicate lookups
        const user = await UserModel.findById(request.userId)
        if (!user) return errorResponse(response, 401, 'Unauthorized - user not found', 'USER_NOT_FOUND')
        request.user = user
        next()
    } catch (error) {
        // if jwt throws, treat as unauthorized
        return errorResponse(response, 401, 'Authentication failed', 'AUTH_ERROR')
    }
}

export default auth