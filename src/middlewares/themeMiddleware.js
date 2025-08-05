import { updateThemeValidation } from '~/validations/v2/themeValidation'
import ApiError from '~/utils/ApiError'
import { StatusCodes } from 'http-status-codes'

const validateUpdateTheme = async (req, res, next) => {
  try {
    await updateThemeValidation.validateAsync(req.body, { abortEarly: false })
    next()
  } catch (error) {
    next(new ApiError(StatusCodes.BAD_REQUEST, error.message))
  }
}

const validateCreateTheme = async (req, res, next) => {
  try {
    await createThemeValidation.validateAsync(req.body, { abortEarly: false })
    next()
  } catch (error) {
    next(new ApiError(StatusCodes.BAD_REQUEST, error.message))
  }
}

export const themeMiddleware = {
  validateUpdateTheme,
  validateCreateTheme
}