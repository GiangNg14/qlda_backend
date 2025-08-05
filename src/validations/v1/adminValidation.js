import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import ApiError from "~/utils/ApiError";

const updateAdmin = async (req, res, next) => {
    const correctCondition = Joi.object({
        // USER
        email: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Email is required',
            'string.empty': 'Email must not be empty',
            'string.min': 'Email must have at least 6 characters',
            'string.max': 'Email must have at most 50 characters',
            'string.trim': 'Email must not have whitespace at beginning or end'
        }),
        name: Joi.string().required(),
        date_of_birth: Joi.date().required(),
        address: Joi.string().required(),
        gender: Joi.string().valid('Male', 'Female', 'Other').required(),
        phone_number: Joi.string().required(),
        work_at: Joi.string().required(),
        avatar_url: Joi.string().uri().allow(null, ''),
        note: Joi.string().allow(null, '')
    });

    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false });
        next();
    } catch (error) {
        next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
    }
};

export const adminValidation = {
    updateAdmin
}