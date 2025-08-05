
import { academicYearModel } from "~/models/v2/academicYearModel"
import { classModel } from "~/models/v2/classModel"
import ApiError from "~/utils/ApiError"
import { StatusCodes } from "http-status-codes"
/**TÌM KIẾM */
const getAllClasses = async () => {
  try {
    const classes = await classModel.getAllClasses()
    return classes
  } catch (error) { throw new Error(error) }
}
const searchClassesByName = async (name) => {
  return await classModel.findClassesByName(name)
}
const findClassesByAcademicYearName = async (yearName) => {
  return await classModel.findClassesByAcademicYearName(yearName)
}
const updateClassById = async (id, data) => {
  return await classModel.updateClassById(id, data)
}

/**TẠO MỚI */
const createNewClass = async (data) => {
  // Lấy ID năm học từ tên
  const academicYear = await academicYearModel.findAcademicYearsByName(data.academic_year_name)

  if (!academicYear || academicYear.length === 0) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Academic year not found')
  }

  const academic_year_id = academicYear[0].aca_year_id

  return await classModel.createNewClass({
    class_name: data.class_name,
    academic_year_id
  })
}

/** XÓA */
const deleteClassById = async (id) => {
  try {
    const result = await classModel.deleteClassById(id)
    return result
  } catch (error) {
    throw new ApiError(StatusCodes.INTERNAL_SERVER_ERROR, 'Error deleting class: ' + error.message)
  }
}

export const classService = {
    getAllClasses,
    searchClassesByName,
    findClassesByAcademicYearName,
    updateClassById,
    createNewClass,
    deleteClassById
}

