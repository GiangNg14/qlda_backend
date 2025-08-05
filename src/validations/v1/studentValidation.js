import Joi from 'joi'
import { StatusCodes } from 'http-status-codes'
import ApiError from '~/utils/ApiError'

const updateStudent = async (req, res, next) => {
  const schema = Joi.object({
    // Thông tin user chung
    email: Joi.string().email().required().messages({
      'string.email': 'Email không hợp lệ',
      'any.required': 'Email là bắt buộc'
    }),
    name: Joi.string().required().messages({
      'any.required': 'Tên là bắt buộc'
    }),
    date_of_birth: Joi.date().required().messages({
      'any.required': 'Ngày sinh là bắt buộc'
    }),
    address: Joi.string().required().messages({
      'any.required': 'Địa chỉ là bắt buộc'
    }),
    gender: Joi.string().valid('Male', 'Female', 'Other').required().messages({
      'any.only': 'Giới tính phải là Male, Female hoặc Other',
      'any.required': 'Giới tính là bắt buộc'
    }),
    phone_number: Joi.string().required().messages({
      'any.required': 'Số điện thoại là bắt buộc'
    }),

    // Thông tin riêng của sinh viên
    student_code: Joi.string().required().messages({
      'any.required': 'Mã sinh viên là bắt buộc'
    }),
    field_id: Joi.number().integer().required().messages({
      'any.required': 'Mã chuyên ngành là bắt buộc'
    }),
    academic_year_id: Joi.number().integer().required().messages({
      'any.required': 'Niên khóa là bắt buộc'
    }),
    class_id: Joi.number().integer().required().messages({
      'any.required': 'Mã lớp là bắt buộc'
    }),
    avatar_url: Joi.string().uri().allow(null, '').messages({
      'string.uri': 'avatar_url phải là một liên kết hợp lệ'
    }),
    note: Joi.string().allow(null, '')
  })

  try {
    await schema.validateAsync(req.body, { abortEarly: false })
    next()
  } catch (error) {
    next(new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, new Error(error).message))
  }
}

export const studentValidation = {
  updateStudent
}
