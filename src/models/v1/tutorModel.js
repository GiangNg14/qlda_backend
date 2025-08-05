import Joi from 'joi'
import { db } from '~/config/db'

const TUTOR_COLLECTION_SCHEMA = Joi.object({
  name: Joi.string().required().messages({ 'any.required': 'Name is required' }),
  date_of_birth: Joi.date().required().messages({ 'any.required': 'Date of birth is required' }),
  phone_number: Joi.string().required(),
  address: Joi.string().required(),
  gender: Joi.string().valid('Male', 'Female', 'Other').required(),
  avatar: Joi.string().allow(null, ''),
  note: Joi.string().allow(null, ''),
  tutor_type: Joi.string().valid('Internal', 'External').required(),
  field_id: Joi.number().required(),
  user_id: Joi.number().required()
})


const createNewTutor = async (data) => {
  const validatedData = await TUTOR_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

  const [result] = await db.pool.query(
    `INSERT INTO tutors 
     (user_id, name, date_of_birth, gender, phone_number, address, tutor_type, note, field_id) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      validatedData.user_id,
      validatedData.name,
      validatedData.date_of_birth,
      validatedData.gender,
      validatedData.phone_number,
      validatedData.address,
      validatedData.tutor_type,
      validatedData.note,
      validatedData.field_id
    ]
  )

  return { id: result.insertId, ...validatedData }
}

//TÌm theo ID
const findTutorById = async (user_id) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, u.email, t.*
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE t.user_id = ?
      `,
      [user_id]
    )
    return rows[0] || null
  } catch (error) {
    throw new Error('Database error when fetching tutor by ID: ' + error.message)
  }
}
const updateTutorById = async (user_id, data) => {
  try {
    const fields = []
    const values = []

    if (data.email) {
      await db.pool.query(
        `UPDATE users SET email = ? WHERE user_id = ?`,
        [data.email, user_id]
      )
    }

    // Chỉ cập nhật những trường có dữ liệu
    if (data.name) {
      fields.push('name = ?')
      values.push(data.name)
    }
    if (data.date_of_birth) {
      fields.push('date_of_birth = ?')
      values.push(data.date_of_birth)
    }
    if (data.address) {
      fields.push('address = ?')
      values.push(data.address)
    }
    if (data.phone_number) {
      fields.push('phone_number = ?')
      values.push(data.phone_number)
    }
    if (data.gender) {
      fields.push('gender = ?')
      values.push(data.gender)
    }
    if (data.tutor_type) {
      fields.push('tutor_type = ?')
      values.push(data.tutor_type)
    }
    if (data.note) {
      fields.push('note = ?')
      values.push(data.note)
    }
    if (data.field_id) {
      fields.push('field_id = ?')
      values.push(data.field_id)
    }

    if (fields.length === 0) {
      return { message: 'No fields to update' }
    }

    values.push(user_id)

    const [result] = await db.pool.query(
      `UPDATE tutors SET ${fields.join(', ')} WHERE user_id = ?`,
      values
    )

    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating tutor: ' + error.message)
  }
}

export const tutorModel = {
    createNewTutor,
    findTutorById,
    updateTutorById
}
