import { db } from "~/config/db"
import Joi from "joi"

const THEME_COLLECTION_SCHEMA = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().allow(''),
    content: Joi.string().allow(''),
    criteria: Joi.array().items(Joi.string()).required()
})
/** TÌM KIẾM **/
const getAllThemes = async () => {
  try {
    const [rows] = await db.pool.query('SELECT  * FROM themes')
    return rows
  } catch (error) {
    throw new Error('Database error when fetching themes: ' + error.message)
  }
}
const searchThemes = async ({ title, status, created_at }) => {
  try {
    const conditions = []
    const values = []

    if (title) {
      conditions.push(`t.theme_name LIKE ?`)
      values.push(`%${title}%`)
    }
    if (status) {
      conditions.push(`t.status = ?`)
      values.push(status)
    }
    if (created_at) {
      conditions.push(`DATE(t.created_at) = ?`)
      values.push(created_at)
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""

    const [rows] = await db.pool.query(
      `SELECT t.* FROM themes t ${whereClause} ORDER BY t.created_at DESC`,
      values
    )

    return rows
  } catch (error) {
    throw new Error("Database error when searching themes: " + error.message)
  }
}

const updateThemeById = async (id, data) => {
  try {
    const fields = []
    const values = []
    const validatedData = await THEME_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    if (data.theme_name) {
      fields.push('theme_name = ?')
      values.push(validatedData.theme_name)
    }
    if (data.description !== undefined) {
      fields.push('description = ?')
      values.push(validatedData.description)
    }
    if (data.status) {
      fields.push('status = ?')
      values.push(validatedData.status)
    }
    if (data.content !== undefined) {
      fields.push('content = ?')
      values.push(validatedData.content)
    }
    if (data.average_score !== undefined) {
      fields.push('average_score = ?')
      values.push(validatedData.average_score)
    }

    if (fields.length === 0) return { message: 'No fields to update.' }

    values.push(id)

    const [result] = await db.pool.query(
      `UPDATE themes SET ${fields.join(', ')} WHERE theme_id = ?`,
      values
    )
    return { affectedRows: result.affectedRows }
  } catch (error) {
    throw new Error('Database error when updating theme: ' + error.message)
  }
}

/** TẠO MỚI */
const createNewTheme = async (data) => {
  try {
    const validatedData = await THEME_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })
    const [result] = await db.pool.query(
      `INSERT INTO themes (theme_name, description, status, content, average_score, created_at)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [
        validatedData.theme_name,
        validatedData.description,
        validatedData.status,
        validatedData.content,
        validatedData.average_score
      ]
    )
    return {
      insertId: result.insertId, 
      ...data
    }
  } catch (error) {
    throw new Error('Database error when creating new theme: ' + error.message)
  }
}

const createNewCriteria = async (data) => {
  try {
    const { theme_id, criteria_text } = data

    if (!theme_id || !criteria_text) {
      throw new Error('theme_id and criteria_text are required to create criteria.')
    }

    const [result] = await db.pool.query(
      `INSERT INTO criteria_details (theme_id, name)
       VALUES (?, ?)`,
      [theme_id, criteria_text]
    )

    return result
  } catch (error) {
    throw new Error('Database error when creating new criteria: ' + error.message)
  }
}


/** XÓA */
const deleteThemeById = async (id) => {
    try {
        const [result] = await db.pool.query(
            `DELETE FROM themes WHERE theme_id = ?`,
            [id]
        )
        return result
    } catch (error) {
        throw new Error('Database error when deleting class: ' + error.message)
    }
}

export const themeModel = {
    searchThemes,
    getAllThemes,
    createNewTheme,
    updateThemeById,
    deleteThemeById,
    createNewCriteria
}