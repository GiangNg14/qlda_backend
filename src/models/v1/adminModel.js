import Joi from 'joi'
import { db } from '~/config/db'

const MANAGER_COLLECTION_SCHEMA = Joi.object({
  name: Joi.string().required(),
  date_of_birth: Joi.date().required(),
  address: Joi.string().required(),
  gender: Joi.string().valid('Male', 'Female', 'Other').required(),
  phone_number: Joi.string().required(),
  work_at: Joi.string().required(),
  avatar_url: Joi.string().uri().allow(null, ''),
  note: Joi.string().allow(null, ''),
  user_id: Joi.number().required()
})

// ✅ Tạo mới manager
const createNewAdmin = async (data) => {
  try {
    const validatedData = await MANAGER_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    const [result] = await db.pool.query(
      `INSERT INTO managers 
        (name, date_of_birth, address, gender, phone_number, work_at, avartar_url, note, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        validatedData.name,
        validatedData.date_of_birth,
        validatedData.address,
        validatedData.gender,
        validatedData.phone_number,
        validatedData.work_at,
        validatedData.avatar_url,
        validatedData.note,
        validatedData.user_id
      ]
    )

    return {
      id: result.insertId,
      ...validatedData
    }
  } catch (error) {
    throw new Error('Database error when creating manager: ' + error.message)
  }
}

// ✅ Lấy tất cả admins
const getAllAdmins = async () => {
  try {
    const [rows] = await db.pool.query('SELECT  * FROM managers')
    return rows
  } catch (error) {
    throw new Error('Database error when fetching managers: ' + error.message)
  }
}

//Tìm kiếm admin theo tên
const findAdminsByName = async (name) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT u.user_id, u.email, m.*
       FROM managers m
       JOIN users u ON u.user_id = m.user_id
       WHERE u.user_role = 1 AND m.name LIKE ?`,
      [`%${name}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding admins by name: ' + error.message)
  }
}

//Tìm kiếm admin theo số điện thoại
const findAdminsByPhoneNumber = async (phone_number) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT u.user_id, u.email, m.*
       FROM managers m
       JOIN users u ON u.user_id = m.user_id
       WHERE u.user_role = 1 AND m.phone_number LIKE ?`,
      [`%${phone_number}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding admins by phone number: ' + error.message)
  }
}

//TÌm theo ID
const findAdminById = async (user_id) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, u.email, m.name, m.date_of_birth, m.gender, m.phone_number,
             m.address, m.work_at, m.avartar_url, m.note
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE m.user_id = ?
      `,
      [user_id]
    )
    return rows[0] || null
  } catch (error) {
    throw new Error('Database error when fetching admin by ID: ' + error.message)
  }
}
const updateAdminById = async (user_id, data) => {
  try {

    if (data.email) {
      await db.pool.query(
        `UPDATE users SET email = ? WHERE user_id = ?`,
        [data.email, user_id]
      )
    }
    // Tạo mảng lưu các phần cần cập nhật
    const fields = []
    const values = []

    // Chỉ thêm vào câu query những trường có giá trị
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

    if (data.gender) {
      fields.push('gender = ?')
      values.push(data.gender)
    }

    if (data.phone_number) {
      fields.push('phone_number = ?')
      values.push(data.phone_number)
    }

    if (data.work_at) {
      fields.push('work_at = ?')
      values.push(data.work_at)
    }

    if (data.avartar_url) {
      fields.push('avartar_url = ?')
      values.push(data.avartar_url)
    }

    if (data.note) {
      fields.push('note = ?')
      values.push(data.note)
    }

    // Nếu không có gì để cập nhật
    if (fields.length === 0) return { message: 'No fields to update.' }

    // Thêm user_id vào cuối danh sách value
    values.push(user_id)

    const [result] = await db.pool.query(
      `UPDATE managers SET ${fields.join(', ')} WHERE user_id = ?`,
      values
    )

    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating admin: ' + error.message)
  }
}


export const adminModel = {
  MANAGER_COLLECTION_SCHEMA,
  getAllAdmins,
  createNewAdmin,
  findAdminsByName,
  findAdminsByPhoneNumber,
  findAdminById,
  updateAdminById
}
