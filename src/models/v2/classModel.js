import { db } from "~/config/db"
import Joi from "joi"

const CLASS_COLLECTION_SCHEMA = Joi.object({
  class_name: Joi.string().required(),
  academic_year_id: Joi.number().integer().required()
})
/** TÌM KIẾM **/
const getAllClasses = async () => {
  try {
    const [rows] = await db.pool.query('SELECT  * FROM classes')
    return rows
  } catch (error) {
    throw new Error('Database error when fetching classes: ' + error.message)
  }
}
//Tìm theo tên
const findClassesByName = async (name) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT * FROM classes WHERE class_name LIKE ?`,
      [`%${name}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when finding classes by name: ' + error.message)
  }
}
const findClassesByAcademicYearName = async (yearName) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT c.*
       FROM classes c
       JOIN academic_years ay ON c.academic_year_id = ay.aca_year_id
       WHERE ay.aca_year_name LIKE ?`,
      [`%${yearName}%`]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when searching classes by academic year name: ' + error.message)
  }
}

const updateClassById = async (id, data) => {
  try {
    const validatedData = await CLASS_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })
    const [result] = await db.pool.query(
      `UPDATE classes SET class_name = ?, academic_year_id = ? WHERE id = ?`,
      [validatedData.class_name, validatedData.academic_year_id, id]
    )
    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating class: ' + error.message)
  }
}

/** TẠO MỚI */
const createNewClass = async (data) => {
  try {
    const validatedData = await CLASS_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    const [result] = await db.pool.query(
      `INSERT INTO classes (class_name, academic_year_id) VALUES (?, ?)`,
      [validatedData.class_name, validatedData.academic_year_id]
    )
    return {
      id: result.insertId,
      ...data
    }
  } catch (error) {
    throw new Error('Database error when creating class: ' + error.message)
  }
}
const checkFieldNameExists = async (name) => {
  const normalized = name.trim().toLowerCase()
  const [rows] = await db.pool.query(
    `SELECT * FROM classes WHERE LOWER(TRIM(class_name)) = ?`,
    [normalized]
  )
  return rows.length > 0
}

/** XÓA */
const deleteClassById = async (id) => {
  try {
    const [result] = await db.pool.query(
      `DELETE FROM classes WHERE class_id = ?`,
      [id]
    )
    return result
  } catch (error) {
    throw new Error('Database error when deleting class: ' + error.message)
  }
}

export const classModel = {
    getAllClasses,
    findClassesByName,
    findClassesByAcademicYearName,
    updateClassById,
    createNewClass,
    checkFieldNameExists,
    deleteClassById
}