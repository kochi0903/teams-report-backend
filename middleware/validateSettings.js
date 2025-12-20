import PlatformSetting from '../models/PlatformSetting.js';

const validateSettingValue = (value, dataType) => {
  switch (dataType.toLowerCase()) {
    case 'number':
      const num = Number(value);
      return !isNaN(num);
    case 'boolean':
      return value === 'true' || value === 'false';
    case 'json':
      try {
        JSON.parse(value);
        return true;
      } catch {
        return false;
      }
    case 'string':
      return typeof value === 'string';
    default:
      return true;
  }
};

export const validatePlatformSettings = async (req, res, next) => {
  try {
    const { settings } = req.body;
    
    if (!Array.isArray(settings)) {
      return res.status(400).json({
        message: "Settings must be an array",
        error: true,
        success: false
      });
    }

    // Validate each setting
    for (const setting of settings) {
      const { setting_key, setting_value, data_type } = setting;
      
      if (!setting_key || setting_value === undefined || !data_type) {
        return res.status(400).json({
          message: "Each setting must have key, value and data_type",
          error: true,
          success: false
        });
      }

      // Validate value format based on data_type
      if (!validateSettingValue(setting_value, data_type)) {
        return res.status(400).json({
          message: `Invalid value format for setting ${setting_key}. Expected type: ${data_type}`,
          error: true,
          success: false
        });
      }
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Error validating settings",
      error: true,
      success: false
    });
  }
};