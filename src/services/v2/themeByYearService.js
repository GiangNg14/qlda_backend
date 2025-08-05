import ApiError from "~/utils/ApiError"
import { StatusCodes } from "http-status-codes"
import { themeByYearModel } from "~/models/v2/themeByYearModel";
/**TÌM KIẾM */
const getThemeListWithFilter = async (year, created_at, limit, offset) => {
  return await themeByYearModel.getThemesByYearWithFilterList(year, created_at, limit, offset)
}

const getThemeSummaryWithFilter = async (year, created_at) => {
  return await themeByYearModel.getThemesByYearSummary(year, created_at)
}

const updateThemeByYear = async (tby_id, data) => {
  return await themeByYearModel.updateById(tby_id, data)
}
/**TẠO MỚI */
const createNewThemeByYear = async ({ academic_year_id, theme_ids }) => {
  let successCount = 0
  const failedThemeIds = []

  for (const theme_id of theme_ids) {
    try {
      const exists = await themeByYearModel.checkExists({ theme_id, academic_year_id })

      if (!exists) {
        await themeByYearModel.createNewThemeByYear({ theme_id, academic_year_id })
        successCount++
      } else {
        failedThemeIds.push(theme_id) // trùng nên không thêm
      }
    } catch (err) {
      failedThemeIds.push(theme_id)
    }
  }

  return { successCount, failedThemeIds }
}

const deleteThemeByYear = async (academic_year_id) => {
  return await themeByYearModel.deleteById(academic_year_id)
}

export const themeByYearService = {
    getThemeListWithFilter,
    getThemeSummaryWithFilter,
    updateThemeByYear,
    deleteThemeByYear,
    createNewThemeByYear
}