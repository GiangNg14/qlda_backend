import { db } from "~/config/db"
import Joi from "joi"

const FIELD_COLLECTION_SCHEMA = Joi.object({
  name: Joi.string().required(),
})
/** TÌM KIẾM **/
const getAllFields = async () => {
  try {
    const [rows] = await db.pool.query('SELECT  * FROM fields')
    return rows
  } catch (error) {
    throw new Error('Database error when fetching fields: ' + error.message)
  }
}
//Tìm theo tên
const findFieldsByName = async (name) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT * FROM fields WHERE field_name LIKE ?`,
      [`%${name}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding fields by name: ' + error.message)
  }
}

const findFieldById = async (field_id) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT * FROM fields WHERE field_id = ?
      `,
      [field_id]
    )
    return rows[0] || null
  } catch (error) {
    throw new Error('Database error when fetching field by ID: ' + error.message)
  }
}
const updateFieldById = async (field_id, data) => {
  try {
    // Tạo mảng lưu các phần cần cập nhật
    const fields = []
    const values = []
    if (data.name) {
      fields.push('field_name = ?')
      values.push(data.name)
    }
    if (fields.length === 0) return { message: 'No fields to update.' }
    values.push(field_id)

    const [result] = await db.pool.query(
      `UPDATE fields SET ${fields} WHERE field_id = ?`,
      values
    )
    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating field: ' + error.message)
  }
}

/** TẠO MỚI */
const createNewField = async (data) => {
  try {
    const validatedData = await FIELD_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    const [result] = await db.pool.query(
      `INSERT INTO fields (field_name)
       VALUES (?)`,
      [validatedData.name]
    )
    return {
      id: result.insertId,
      ...validatedData
    }
  } catch (error) {
    throw new Error('Database error when creating field: ' + error.message)
  }
}
const checkFieldNameExists = async (name) => {
  const normalized = name.trim().toLowerCase()
  const [rows] = await db.pool.query(
    `SELECT * FROM fields WHERE LOWER(TRIM(field_name)) = ?`,
    [normalized]
  )
  return rows.length > 0
}

export const fieldModel = {
    getAllFields,
    findFieldsByName,
    findFieldById,
    updateFieldById,
    createNewField,
    checkFieldNameExists
}