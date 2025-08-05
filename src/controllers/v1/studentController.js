import { studentService } from "~/services/v1/studentService"
import { StatusCodes } from "http-status-codes"

//Lấy tất cả sinh viên
const getAllStudents = async (req, res, next) => {
  try {
    const users = await studentService.getAllStudents()
    res.status(StatusCodes.OK).json(users)
  } catch (error) {next(error)}
}

//Lấy sinh viên theo tên
const searchStudentsByName = async (req, res, next) => {
  try {
    const name = req.query.name || ''
    const students = await studentService.searchStudentsByName(name)
    res.status(StatusCodes.OK).json(students)
  } catch (error) {
    next(error)
  }
}

//Lấy theo mã sinh viên
const searchStudentByCode = async (req, res, next) => {
  try {
    const student_code = req.query.student_code
    if (!student_code) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Student code query is required.' })
    }
    console.log(student_code)
    const results = await studentService.searchStudentByCode(student_code)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}

//Lấy sinh viên theo chuyên ngành
const getStudentsByFieldName = async (req, res, next) => {
  try {
    const fieldName = req.query.field_name
    if (!fieldName) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Field name is required' })
    }

    const results = await studentService.searchStudentsByFieldName(fieldName)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}
//Lấy sinh viên theo ID
const getStudentById = async (req, res, next) => {
  const { id } = req.params
  const student = await studentService.getStudentById(id, req.body)
  res.status(200).json(student)
}
//Cập nhật admin
const updateStudentById = async (req, res, next) => {
  const { id } = req.params
 
  const updatedStudent = await studentService.updateStudentById(id, req.body)
  res.status(200).json(updatedStudent)
}
export const studentController = {
    getAllStudents,
    searchStudentsByName,
    searchStudentByCode,
    getStudentsByFieldName,
    getStudentById,
    updateStudentById
}