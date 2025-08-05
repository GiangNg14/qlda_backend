import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import ApiError from "~/utils/ApiError";

const updateClass = async (req, res, next) => {
    const correctCondition = Joi.object({
        class_name: Joi.string().required(),
        academic_year_name: Joi.string().required()
    });
    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false });
        next();
    } catch (error) {
        next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
    }
};

export const classValidation = {
    updateClass
}