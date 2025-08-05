import Joi from 'joi'
import { db } from '~/config/db'

// 1. Tên collection
const STUDENT_COLLECTION_NAME = 'students'

// 2. Schema xác thực Joi`
const STUDENT_COLLECTION_SCHEMA = Joi.object({
    student_code: Joi.string().required().min(5).max(20).trim().strict(),
    name: Joi.string().required().min(3).max(50).trim().strict(), // Dùng name, không dùng full_name
    dateOfBirth: Joi.date().required(),
    phone_number: Joi.string().pattern(/^[0-9]{9,15}$/).required(),
    address: Joi.string().max(255).required(),
    gender: Joi.string().valid('male', 'female').required().strict(),
    field_id: Joi.string().required(),
    academic_year_id: Joi.number().integer().positive().required(),
    class_id: Joi.number().integer().positive().required(),
    avatar: Joi.string().uri().required(),
    note: Joi.string().allow('', null),
    user_id: Joi.number().integer().positive().required() // Thêm dòng này ✅
});

// 3. Hàm tạo mới
const createNewStudent = async (data) => {
    try {
        const validatedData = await STUDENT_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

        const { user_id, student_code, name, dateOfBirth, email, phone_number, address, gender, field_id, academic_year_id, class_id, avatar, note } = validatedData

        // Insert user vào bảng users
        const [result] = await db.pool.query(
            `INSERT INTO students 
  (student_code, name, date_of_birth, phone_number, address, gender, field_id, academic_year_id, class_id, avatar_url, note, user_id) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                student_code,
                name,
                dateOfBirth,
                phone_number,
                address,
                gender,
                field_id,
                academic_year_id,
                class_id,
                avatar,
                note,
                user_id
            ]
        );
        return {
            id: result.insertId,
            ...validatedData
        }
    } catch (error) {
        throw new Error(error)
    }
}

// ✅ Lấy tất cả students
const getAllStudents = async () => {
  try {
    const [rows] = await db.pool.query('SELECT * FROM students')
    return rows
  } catch (error) {
    throw new Error('Database error when fetching managers: ' + error.message)
  }
}

//Tìm kiếm sv theo tên
const findStudentsByName = async (name) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT u.user_id, u.email, s.*
       FROM students s
       JOIN users u ON u.user_id = s.user_id
       WHERE u.user_role = 3 AND s.name LIKE ?`,
      [`%${name}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding students by name: ' + error.message)
  }
}

//Tìm kiếm sv theo mã sinh viên
const findStudentsByCode = async (student_code) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT u.user_id, u.email, s.*
       FROM students s
       JOIN users u ON u.user_id = s.user_id
       WHERE u.user_role = 3 AND s.student_code LIKE ?`,
      [`%${student_code}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding students by student code: ' + error.message)
  }
}

//Tìm kiếm sv theo chuyên ngành
const findStudentsByFieldName = async (fieldName) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT s.*, u.email, f.field_name
      FROM students s
      JOIN users u ON s.user_id = u.user_id
      JOIN fields f ON s.field_id = f.field_id
      WHERE f.field_name = ?
      `,
      [fieldName]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when fetching students by field name: ' + error.message)
  }
}

//TÌm theo ID
const findStudentById = async (user_id) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, u.email, s.*
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE s.user_id = ?
      `,
      [user_id]
    )
    return rows[0] || null
  } catch (error) {
    throw new Error('Database error when fetching student by ID: ' + error.message)
  }
}
const updateStudentById = async (user_id, data) => {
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
    if (data.avatar_url) {
      fields.push('avatar_url = ?')
      values.push(data.avatar_url)
    }
    if (data.note) {
      fields.push('note = ?')
      values.push(data.note)
    }
    if (data.field_id) {
      fields.push('field_id = ?')
      values.push(data.field_id)
    }
    if (data.academic_year_id) {
      fields.push('academic_year_id = ?')
      values.push(data.academic_year_id)
    }
    if (data.class_id) {
      fields.push('class_id = ?')
      values.push(data.class_id)
    }

    if (fields.length === 0) {
      return { message: 'No fields to update' }
    }

    values.push(user_id)

    const [result] = await db.pool.query(
      `UPDATE students SET ${fields.join(', ')} WHERE user_id = ?`,
      values
    )

    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating student: ' + error.message)
  }
}
export const studentModel = {
    STUDENT_COLLECTION_NAME,
    STUDENT_COLLECTION_SCHEMA,
    createNewStudent,
    getAllStudents,
    findStudentsByName,
    findStudentsByCode,
    findStudentsByFieldName,
    findStudentById,
    updateStudentById
}
