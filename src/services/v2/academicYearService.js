import { academicYearModel } from "~/models/v2/academicYearModel"
import ApiError from "~/utils/ApiError"
import { StatusCodes } from "http-status-codes"
/**TÌM KIẾM */
const getAllAcdemicYears = async () => {
  try {
    const years = await academicYearModel.getAllAcdemicYears()
    return years
  } catch (error) { throw new Error(error) }
}
const searchAcaYearsByName = async (name) => {
  return await academicYearModel.findAcademicYearsByName(name)
}

const updateAcaYearByName = async (id, data) => {
  return await academicYearModel.updateAcademicYearByName(id, data)
}

/**TẠO MỚI */
const createNewAcaYear = async (data) => {
  const existed = await academicYearModel.checkFieldNameExists(data.name)
  if (existed) {
    throw new ApiError(StatusCodes.CONFLICT, 'Academic year name already exists')
  }

  const newAcaYear = await academicYearModel.createNewAcademicYear({
    name: data.name,
    beginning_year: data.beginning_year
  })

  return { academicYear: newAcaYear }
}

/** XÓA */
const deleteAcademicYearByName = async (name) => {
  try {
    const result = await academicYearModel.deleteAcademicYearByName(name)
    return result
  } catch (error) {
    throw new ApiError(StatusCodes.INTERNAL_SERVER_ERROR, 'Error deleting academic year: ' + error.message)
  }
}

export const academicYearService = {
    getAllAcdemicYears,
    searchAcaYearsByName,
    updateAcaYearByName,
    createNewAcaYear,
    deleteAcademicYearByName
}