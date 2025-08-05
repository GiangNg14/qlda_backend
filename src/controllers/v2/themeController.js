const { fieldService } = require("~/services/v2/fieldService")
import { StatusCodes } from "http-status-codes"
import { themeService } from "~/services/v2/themeService"

/** TÌM KIẾM **/
const getAllThemes = async (req, res, next) => {
    try {
        const themes = await themeService.getAllThemes()
        res.status(StatusCodes.OK).json(themes)
    } catch (error) { next(error) }
}
const searchThemes = async (req, res, next) => {
    try {
        const result = await themeService.searchThemes(req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}
const updateThemeById = async (req, res, next) => {
    try {
        const { id } = req.params
        const updated = await themeService.updateThemeById(id, req.body)
        res.status(StatusCodes.OK).json(updated)
    } catch (error) {
        next(error)
    }
}

/** TẠO MỚI **/
const createNewTheme = async (req, res, next) => {
  try {
    const { theme_name, description, status, content, average_score, criteria = [] } = req.body

    if (!theme_name || !content) {
      return res.status(400).json({ message: "Tên đề tài và nội dung là bắt buộc." })
    }

    // Gọi service để xử lý logic
    const result = await themeService.createNewTheme({
      theme_name,
      description,
      status,
      content,
      average_score,
      criteria
    })

    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

const deleteThemeById = async (req, res, next) => {
    try {
        const themeId = req.params.id
        const result = await themeService.deleteThemeById(themeId)

        if (result.affectedRows === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: 'Theme not found' })
        }

        res.status(StatusCodes.OK).json({ message: 'Theme deleted successfully' })
    } catch (error) {
        next(error)
    }
}
export const themeController = {
    getAllThemes,
    searchThemes,
    updateThemeById,
    createNewTheme,
    deleteThemeById
}