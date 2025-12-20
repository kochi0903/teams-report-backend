import { validationResult } from 'express-validator'

export function handleValidation(req) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return { ok: false, errors: errors.array() }
  }
  return { ok: true }
}

export function ruleEmail(field = 'email') {
  return [
    { field, validator: 'isEmail', message: 'Valid email required' }
  ]
}

// Note: express-validator is already used in routes directly; this helper currently provides a small central place
// to check results. Extend as needed to produce standardized error payloads.
