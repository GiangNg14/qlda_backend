import Joi from 'joi';
import ApiError from '~/utils/ApiError';
import { StatusCodes } from 'http-status-codes';

const updateTurnValidation = async (req, res, next) => {
  const schema = Joi.object({
    turn_name: Joi.string().required().messages({
      'string.base': 'Tên đợt phải là chuỗi',
      'any.required': 'Tên đợt là bắt buộc'
    }),
    start_date: Joi.date().required().messages({
      'date.base': 'Ngày bắt đầu không hợp lệ',
      'any.required': 'Ngày bắt đầu là bắt buộc'
    }),
    end_date: Joi.date().required().messages({
      'date.base': 'Ngày kết thúc không hợp lệ',
      'any.required': 'Ngày kết thúc là bắt buộc'
    }),
    academic_year_id: Joi.number().integer().required().messages({
      'number.base': 'academic_year_id phải là số nguyên',
      'any.required': 'academic_year_id là bắt buộc'
    })
  });

  try {
    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details.map((err) => err.message).join(', ');
    next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, errorMessage));
  }
};

const createTurnValidation = async (req, res, next) => {
  const schema = Joi.object({
    turn_name: Joi.string().required().messages({
      'any.required': 'Tên đợt là bắt buộc',
      'string.base': 'Tên đợt phải là chuỗi'
    }),
    start_date: Joi.date().required().messages({
      'any.required': 'Thời gian bắt đầu là bắt buộc',
      'date.base': 'Thời gian bắt đầu phải là ngày hợp lệ'
    }),
    end_date: Joi.date().required().messages({
      'any.required': 'Thời gian kết thúc là bắt buộc',
      'date.base': 'Thời gian kết thúc phải là ngày hợp lệ'
    }),
    academic_year_id: Joi.number().integer().required().messages({
      'any.required': 'Năm học áp dụng là bắt buộc',
      'number.base': 'Năm học phải là số'
    })
  })

  try {
    await schema.validateAsync(req.body, { abortEarly: false })
    next()
  } catch (error) {
    next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, error.message))
  }
}
export const turnValidation = {
  updateTurnValidation,
  createTurnValidation
};
