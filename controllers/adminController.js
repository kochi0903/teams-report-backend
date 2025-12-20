import PlatformSetting from '../models/PlatformSetting.js'
import asyncHandler from '../utils/asyncHandler.js'
import { successResponse, errorResponse } from '../utils/response.js'

export const createSetting = asyncHandler(async (req, res) => {
  const { settingKey, settingValue, dataType } = req.body
  if (!settingKey) return errorResponse(res, 422, 'settingKey required')
  const setting = await PlatformSetting.create({ setting_key: settingKey, setting_value: settingValue, data_type: dataType })
  return successResponse(res, 201, 'Setting created', { id: setting._id })
})

export const listSettings = asyncHandler(async (req, res) => {
  const settings = await PlatformSetting.find({})
  return successResponse(res, 200, 'Settings fetched', { settings })
})

export const updateSetting = asyncHandler(async (req, res) => {
  const setting = await PlatformSetting.findByIdAndUpdate(req.params.configId, { setting_value: req.body.settingValue }, { new: true })
  if (!setting) return errorResponse(res, 404, 'Setting not found')
  return successResponse(res, 200, 'Setting updated', { setting })
})
