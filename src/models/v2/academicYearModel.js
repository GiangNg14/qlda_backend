import { db } from "~/config/db"
import Joi from "joi"

const YEAR_COLLECTION_SCHEMA = Joi.object({
  name: Joi.string().required(),
  beginning_year: Joi.number().integer().min(1900).max(2100).required()
})
/** TÌM KIẾM **/
const getAllAcdemicYears = async () => {
  try {
    const [rows] = await db.pool.query('SELECT  * FROM academic_years')
    return rows
  } catch (error) {
    throw new Error('Database error when fetching academic years: ' + error.message)
  }
}
//Tìm theo tên
const findAcademicYearsByName = async (name) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT * FROM academic_years WHERE aca_year_name LIKE ?`,
      [`%${name}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding academic years by name: ' + error.message)
  }
}

const findAcademicYearsIDByName = async (name) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT aca_year_id FROM academic_years WHERE aca_year_name LIKE ?`,
      [`%${name}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding academic years by name: ' + error.message)
  }
}

const updateAcademicYearByName = async (name, data) => {
  try {

    const validatedData = await YEAR_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    // Tạo mảng lưu các phần cần cập nhật
    const fields = []
    const values = []
    if (data.name) {
      fields.push('aca_year_name = ?')
      values.push(validatedData.name)
    }
    if (data.beginning_year) {
      fields.push('beginning_year = ?')
      values.push(validatedData.beginning_year)
    }
    if (fields.length === 0) return { message: 'No years to update.' }
    values.push(name)

    const [result] = await db.pool.query(
      `UPDATE academic_years SET ${fields} WHERE aca_year_name = ?`,
      values
    )
    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating academic year: ' + error.message)
  }
}

/** TẠO MỚI */
const createNewAcademicYear = async (data) => {
  try {
    const validatedData = await YEAR_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    const [result] = await db.pool.query(
      `INSERT INTO academic_years (aca_year_name, beginning_year)
       VALUES (?,?)`,
      [validatedData.name, validatedData.beginning_year]
    )
    return {
      id: result.insertId,
      ...validatedData
    }
  } catch (error) {
    throw new Error('Database error when creating academic year: ' + error.message)
  }
}
const checkFieldNameExists = async (name) => {
  const normalized = name.trim().toLowerCase()
  const [rows] = await db.pool.query(
    `SELECT * FROM academic_years WHERE LOWER(TRIM(aca_year_name)) = ?`,
    [normalized]
  )
  return rows.length > 0
}

/** XÓA */
const deleteAcademicYearByName = async (name) => {
  try {
    const [result] = await db.pool.query(
      `DELETE FROM academic_years WHERE aca_year_name = ?`,
      [name]
    )
    return result
  } catch (error) {
    throw new Error('Database error when deleting academic year: ' + error.message)
  }
}

export const academicYearModel = {
    getAllAcdemicYears,
    findAcademicYearsByName,
    updateAcademicYearByName,
    createNewAcademicYear,
    checkFieldNameExists,
    deleteAcademicYearByName,
    findAcademicYearsIDByName
}