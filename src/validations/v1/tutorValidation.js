import Joi from 'joi'
import { StatusCodes } from 'http-status-codes'
import ApiError from '~/utils/ApiError'

const updateTutor = async (req, res, next) => {
  const tutorSchema = Joi.object({
    // USER
    email: Joi.string().email().required().min(6).max(50).trim().strict().messages({
      'any.required': 'Email is required',
      'string.email': 'Email must be a valid email address',
      'string.empty': 'Email must not be empty',
      'string.min': 'Email must have at least 6 characters',
      'string.max': 'Email must have at most 50 characters'
    }),
    name: Joi.string().required().max(100),
    date_of_birth: Joi.date().required(),
    gender: Joi.string().valid('Male', 'Female', 'Other').required(),
    phone_number: Joi.string().pattern(/^[0-9]{10,11}$/).required().messages({
      'string.pattern.base': 'Phone number must be 10 or 11 digits'
    }),
    address: Joi.string().required().max(255),
    tutor_type: Joi.string().valid('Internal', 'External').required(),
    note: Joi.string().allow(null, '').max(255),
    avatar_url: Joi.string().uri().allow(null, ''),
    field_id: Joi.number().integer().required()
  })

  try {
    await tutorSchema.validateAsync(req.body, { abortEarly: false })
    next()
  } catch (error) {
    next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, error.message))
  }
}

export const tutorValidation = {
  updateTutor
}
