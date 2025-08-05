import { academicYearModel } from "~/models/v2/academicYearModel"
import { classService } from "~/services/v2/classService"
import { StatusCodes } from "http-status-codes"
import ApiError from "~/utils/ApiError"

/** TÌM KIẾM **/
const getAllClasses = async (req, res, next) => {
  try {
    const classes = await classService.getAllClasses()
    res.status(StatusCodes.OK).json(classes)
  } catch (error) {next(error)}
}

//Tìm theo tên
const searchClassesByName = async (req, res, next) => {
  try {
    const name = req.query.name || ''
    const classes = await classService.searchClassesByName(name)
    res.status(StatusCodes.OK).json(classes)
  } catch (error) {
    next(error)
  }
}
const findClassesByAcademicYearName = async (req, res, next) => {
  try {
    const yearName = req.query.name || ''
    const classes = await classService.findClassesByAcademicYearName(yearName)
    res.status(StatusCodes.OK).json(classes)
  } catch (error) {
    next(error)
  }
}
const updateClassById = async (req, res, next) => {
  try {
    const { id } = req.params
    const { class_name, academic_year_name } = req.body
    if (!class_name || !academic_year_name) {
      return res.status(400).json({ message: 'Class name and academic year name are required' })
    }
    const yearRows = await academicYearModel.findAcademicYearsIDByName(academic_year_name)
    const academic_year_id = yearRows[0].aca_year_id
    const updatedClass = await classService.updateClassById(id, {
      class_name,
      academic_year_id
    })

    res.status(200).json(updatedClass)
  } catch (error) {
    next(error)
  }
}

/** TẠO MỚI **/
const createNewClass = async (req, res, next) => {
  try {
    const { class_name, academic_year_name } = req.body

    if (!class_name || !academic_year_name) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: 'Class name and academic year name are required'
      })
    }

    const newClass = await classService.createNewClass({ class_name, academic_year_name })
    res.status(StatusCodes.CREATED).json(newClass)
  } catch (error) {
    next(error)
  }
}

/** XÓA */
const deleteClassById = async (req, res, next) => {
  try {
    const classId = req.params.id
    const result = await classService.deleteClassById(classId)

    if (result.affectedRows === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ message: 'Class not found' })
    }

    res.status(StatusCodes.OK).json({ message: 'Class deleted successfully' })
  } catch (error) {
    next(error)
  }
}
export const classController = {
    getAllClasses,
    searchClassesByName,
    findClassesByAcademicYearName,
    updateClassById,
    createNewClass,
    deleteClassById
}