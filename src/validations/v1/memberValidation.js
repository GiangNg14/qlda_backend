import Joi from 'joi'

export const updateMemberSchema = Joi.object({
  email: Joi.string().email().optional(),
  name: Joi.string().min(2).max(100).optional(),

  phone_number: Joi.string()
    .pattern(/^[0-9]{9,11}$/)
    .message('Phone number must be 9 to 11 digits.')
    .optional(),

  address: Joi.string().max(255).optional(),

  gender: Joi.string().valid('Male', 'Female', 'Other').optional(),

  date_of_birth: Joi.date().iso().less('now').optional()
})
