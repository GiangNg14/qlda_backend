import { db } from "~/config/db"
import Joi from "joi"

const THEME_COLLECTION_SCHEMA = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow(''),
  content: Joi.string().allow(''),
  criteria: Joi.array().items(Joi.string()).required()
})
/** TÌM KIẾM **/
const getThemesByYearWithFilter = async (year, created_at, limit, offset) => {
  try {
    const [rows] = await db.pool.query(`
      SELECT
      tby.tby_id,
        ay.aca_year_id,
        ay.aca_year_name AS year_name,
        COUNT(tby.theme_id) AS theme_count,
        MIN(t.created_at) AS created_at
      FROM theme_by_year tby
      JOIN academic_years ay ON tby.academic_year_id = ay.aca_year_id
      JOIN themes t ON tby.theme_id = t.theme_id
      WHERE
        (? IS NULL OR ay.aca_year_name = ?)
        AND (? IS NULL OR DATE(t.created_at) = ?)
      GROUP BY ay.aca_year_id, ay.aca_year_name
      ORDER BY ay.beginning_year DESC
      LIMIT ? OFFSET ?
    `, [year, year, created_at, created_at, limit, offset]);

    return rows;
  } catch (error) {
    throw new Error('Database error when getting themes by year: ' + error.message);
  }
};


const updateById = async (tby_id, data) => {
  const fields = []
  const values = []

  if (data.academic_year_id) {
    fields.push('academic_year_id = ?')
    values.push(data.academic_year_id)
  }

  if (data.created_at) {
    fields.push('created_at = ?')
    values.push(data.created_at)
  }

  values.push(tby_id)

  const [result] = await db.pool.query(
    `UPDATE theme_by_year SET ${fields.join(', ')} WHERE tby_id = ?`,
    values
  )
  return result
}


/** TẠO MỚI */
const createNewThemeByYear = async ({ theme_id, academic_year_id }) => {
  try {
    const [result] = await db.pool.query(
      `INSERT INTO theme_by_year (theme_id, academic_year_id, created_at)
       VALUES (?, ?, NOW())`,
      [theme_id, academic_year_id]
    )
    return result
  } catch (error) {
    throw new Error('Database error when inserting theme_by_year: ' + error.message)
  }
}

const checkExists = async ({ theme_id, academic_year_id }) => {
  try {
    const [rows] = await db.pool.query(
      `SELECT * FROM theme_by_year WHERE theme_id = ? AND academic_year_id = ?`,
      [theme_id, academic_year_id]
    )
    return rows.length > 0
  } catch (error) {
    throw new Error('Database error when checking existence in theme_by_year: ' + error.message)
  }
}

/** XÓA */
const deleteById = async (academic_year_id) => {
  const [result] = await db.pool.query(
    `DELETE FROM theme_by_year WHERE academic_year_id = ?`,
    [academic_year_id]
  )
  return result
}
export const themeByYearModel = {
  getThemesByYearWithFilter,
  updateById,
  deleteById,
  createNewThemeByYear,
  checkExists
}