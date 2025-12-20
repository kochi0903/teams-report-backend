import UserModel from '../models/User.js'

export async function getUserById(id) {
  return UserModel.findById(id).select('-password_hash -refresh_token')
}

export async function updateUserProfile(id, payload) {
  return UserModel.findByIdAndUpdate(id, payload, { new: true }).select('-password_hash -refresh_token')
}
