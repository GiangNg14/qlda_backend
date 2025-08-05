import ApiError from "~/utils/ApiError"
import { StatusCodes } from "http-status-codes"
import { themeModel } from "~/models/v2/themeModel"
/**TÌM KIẾM */
const searchThemes = async (filters) => {
    return await themeModel.searchThemes(filters)
}
const getAllThemes = async () => {
    try {
        const themes = await themeModel.getAllThemes()
        return themes
    } catch (error) { throw new Error(error) }
}

const updateThemeById = async (id, data) => {
    return await themeModel.updateThemeById(id, data)
}
/**TẠO MỚI */
const createNewTheme = async (data) => {
  const { theme_name, description, status, content, average_score, criteria } = data

  // Tạo đề tài
  const theme = await themeModel.createNewTheme({
    theme_name,
    description,
    status,
    content,
    average_score
  })

  // Tạo tiêu chí nếu có
  if (Array.isArray(criteria) && criteria.length > 0) {
    for (const text of criteria) {
      await themeModel.createNewCriteria({
        theme_id: theme.insertId,
        criteria_text: text
      })
    }
  }

  // Trả về kết quả
  return {
    message: "Tạo đề tài thành công",
    theme_id: theme.insertId,
    created_criteria_count: criteria?.length || 0
  }
}

const deleteThemeById = async (id) => {
    try {
        const result = await themeModel.deleteThemeById(id)
        return result
    } catch (error) {
        throw new ApiError(StatusCodes.INTERNAL_SERVER_ERROR, 'Error deleting theme: ' + error.message)
    }
}

export const themeService = {
    searchThemes,
    getAllThemes,
    updateThemeById,
    createNewTheme,
    deleteThemeById
}