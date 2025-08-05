import Joi from 'joi'
import ApiError from '~/utils/ApiError';
import { StatusCodes } from 'http-status-codes';

const createThemeByYearValidation = async (req, res, next) => {
    const correctCondition = Joi.object({
        academic_year_id: Joi.number().integer().required().messages({
            'any.required': 'academic_year_id là bắt buộc',
            'number.base': 'academic_year_id phải là số'
        }),
        theme_ids: Joi.array().items(Joi.number().integer()).min(1).required().messages({
            'array.base': 'theme_ids phải là một mảng',
            'array.min': 'Cần ít nhất một đề tài',
            'any.required': 'theme_ids là bắt buộc'
        })
    });
    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false });
        next();
    } catch (error) {
        next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
    }
};

export const themeByYearValidation = {
    createThemeByYearValidation
}
