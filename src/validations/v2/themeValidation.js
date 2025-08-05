import Joi from 'joi'
import ApiError from '~/utils/ApiError';
import { StatusCodes } from 'http-status-codes';

const updateThemeValidation = async (req, res, next) => {
  const correctCondition = Joi.object({
    theme_name: Joi.string().min(2).max(255).required(),
    description: Joi.string().allow('', null),
    status: Joi.string().valid('Hoạt động', 'Tạm ngưng').required(),
    content: Joi.string().allow('', null),
    average_score: Joi.number().min(0).max(10).required(),
    criteria: Joi.array().items(Joi.string().min(1).max(255)).optional()
  });
  try {
    await correctCondition.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
  }
};

export const themeValidation = {
  updateThemeValidation
}
