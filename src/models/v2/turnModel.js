import { db } from "~/config/db"
import Joi from "joi"

const TURN_COLLECTION_SCHEMA = Joi.object({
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
/**TÌM KIẾM */
const getTurnsWithFilter = async ({ year, name, start_date, end_date, limit, offset }) => {
  try {
    const [rows] = await db.pool.query(`
      SELECT 
        t.id,
        t.turn_name,
        t.start_date,
        t.end_date,
        t.created_at,
        ay.aca_year_id,
        ay.aca_year_name AS academic_year
      FROM turns t
      JOIN academic_years ay ON t.academic_year_id = ay.aca_year_id
      WHERE
        (? IS NULL OR ay.aca_year_name LIKE CONCAT('%', ?, '%')) AND
        (? IS NULL OR t.turn_name LIKE CONCAT('%', ?, '%')) AND
        (? IS NULL OR DATE(t.start_date) = ?) AND
        (? IS NULL OR DATE(t.end_date) = ?)
      ORDER BY t.created_at DESC
      LIMIT ? OFFSET ?
    `, [
      year, year,
      name, name,
      start_date, start_date,
      end_date, end_date,
      limit, offset
    ]);

    return rows;
  } catch (error) {
    throw new Error('DB error in turnModel: ' + error.message);
  }
};

/**SỬA */
const updateTurn = async (id, data) => {
  try {
    const validatedData = await TURN_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })
    const [result] = await db.pool.query(`
      UPDATE turns
      SET turn_name = ?, start_date = ?, end_date = ?, academic_year_id = ?
      WHERE id = ?
    `, [validatedData.turn_name, validatedData.start_date, validatedData.end_date, validatedData.academic_year_id, id]);

    return result.affectedRows;
  } catch (error) {
    throw new Error('Database error when updating turn: ' + error.message);
  }
};

/**XÓA */
const deleteTurn = async (id) => {
  try {
    const [result] = await db.pool.query(`
      DELETE FROM turns WHERE id = ?
    `, [id]);

    return result.affectedRows;
  } catch (error) {
    throw new Error('Database error when deleting turn: ' + error.message);
  }
};

/**THÊM */
const createNewTurn = async (data) => {
  const { turn_name, start_date, end_date, academic_year_id } = data
  const validatedData = await TURN_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })
  const [result] = await db.pool.query(
    `INSERT INTO turns (turn_name, start_date, end_date, academic_year_id, created_at)
     VALUES (?, ?, ?, ?, NOW())`,
    [validatedData.turn_name, validatedData.start_date, validatedData.end_date, validatedData.academic_year_id]
  )

  return result
}

export const turnModel = {
  getTurnsWithFilter,
  updateTurn,
  deleteTurn,
  createNewTurn
}