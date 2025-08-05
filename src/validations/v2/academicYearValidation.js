import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import ApiError from "~/utils/ApiError";

const updateAcaYear = async (req, res, next) => {
    const correctCondition = Joi.object({
        name: Joi.string().required(),
        beginning_year: Joi.number().integer().min(1900).max(2100).required()
    });
    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false });
        next();
    } catch (error) {
        next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
    }
};

export const academicYearValidation = {
    updateAcaYear
}