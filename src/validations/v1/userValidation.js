import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import ApiError from "~/utils/ApiError";

const createNewStudent = async (req, res, next) => {
    const correctCondition = Joi.object({
        // USER
        email: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Email is required',
            'string.empty': 'Email must not be empty',
            'string.min': 'Email must have at least 6 characters',
            'string.max': 'Email must have at most 50 characters',
            'string.trim': 'Email must not have whitespace at beginning or end'
        }),
        password: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Password is required',
            'string.empty': 'Password must not be empty',
            'string.min': 'Password must have at least 6 characters',
            'string.max': 'Password must have at most 50 characters',
            'string.trim': 'Password must not have whitespace at beginning or end'
        }),
        role: Joi.string().valid('Admin', 'Tutor', 'Student').required(),

        // STUDENT
        student_code: Joi.string().required().min(5).max(20).trim().strict(),
        name: Joi.string().required().min(3).max(50).trim().strict(),
        dateOfBirth: Joi.date().required(),
        email: Joi.string().email().required(),
        phone_number: Joi.string().pattern(/^[0-9]{9,15}$/).required(),
        address: Joi.string().max(255).required(),
        gender: Joi.string().valid('male', 'female').required().strict(),
        field_id: Joi.string().required(),
        academic_year_id: Joi.number().integer().positive().required(),
        class_id: Joi.number().integer().positive().required(),
        avatar: Joi.string().uri().required(),
        note: Joi.string().allow('', null), // Ghi chú có thể trống
    });

    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false });
        next();
    } catch (error) {
        next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
    }
};

const createNewTutor = async (req, res, next) => {
    const correctCondition = Joi.object({
        // USER
        email: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Email is required',
            'string.empty': 'Email must not be empty',
            'string.min': 'Email must have at least 6 characters',
            'string.max': 'Email must have at most 50 characters',
            'string.trim': 'Email must not have whitespace at beginning or end'
        }),
        password: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Password is required',
            'string.empty': 'Password must not be empty',
            'string.min': 'Password must have at least 6 characters',
            'string.max': 'Password must have at most 50 characters',
            'string.trim': 'Password must not have whitespace at beginning or end'
        }),
        role: Joi.string().valid('Admin', 'Tutor', 'Student').required(),

        // TUTOR
        name: Joi.string().min(3).max(100).required().messages({
            'any.required': 'Name is required'
        }),
        date_of_birth: Joi.date().less('now').required().messages({
            'date.base': 'Date of birth must be a valid date',
            'any.required': 'Date of birth is required'
        }),
        gender: Joi.string().valid('male', 'female').insensitive().required().messages({
            'any.only': 'Gender must be either male or female',
            'any.required': 'Gender is required'
        }),
        phone_number: Joi.string().pattern(/^[0-9]{9,15}$/).required().messages({
            'string.pattern.base': 'Phone number must be from 9 to 15 digits',
            'any.required': 'Phone number is required'
        }),
        address: Joi.string().max(255).required().messages({
            'any.required': 'Address is required'
        }),
        tutor_type: Joi.string().valid('Internal', 'External').required().messages({
            'any.only': 'Tutor type must be Internal or External',
            'any.required': 'Tutor type is required'
        }),
        note: Joi.string().allow('', null), // Optional
        field_id: Joi.number().integer().positive().required().messages({
            'any.required': 'Field ID is required'
        })
    });

    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false });
        console.log('[DEBUG] Incoming body:', req.body)
        next();
    } catch (error) {
        next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message));
    }
};

const createNewAdmin = async (req, res, next) => {
    const correctCondition = Joi.object({
        // USER
        email: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Email is required',
            'string.empty': 'Email must not be empty',
            'string.min': 'Email must have at least 6 characters',
            'string.max': 'Email must have at most 50 characters',
            'string.trim': 'Email must not have whitespace at beginning or end'
        }),
        password: Joi.string().required().min(6).max(50).trim().strict().messages({
            'any.required': 'Password is required',
            'string.empty': 'Password must not be empty',
            'string.min': 'Password must have at least 6 characters',
            'string.max': 'Password must have at most 50 characters',
            'string.trim': 'Password must not have whitespace at beginning or end'
        }),
        role: Joi.string().valid('Admin', 'Tutor', 'Student').required(),

        // ADMIN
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


export const userValidation = {
    createNewStudent,
    createNewTutor,
    createNewAdmin
};
