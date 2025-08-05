import { studentModel } from "~/models/v1/studentModel"

const getAllStudents = async () => {
  try {
    const student = await studentModel.getAllStudents()
    return student
  } catch (error) { throw new Error(error) }
}

const searchStudentsByName = async (name) => {
  return await studentModel.findStudentsByName(name)
}

//TÌm kiếm theo mã sinh viên
const searchStudentByCode = async (student_code) => {
  try {
    return await studentModel.findStudentsByCode(student_code)
  } catch (error) {
    throw new Error(error.message)
  }
}

//TÌm kiếm theo chuyên ngành
const searchStudentsByFieldName = async (fieldName) => {
  try {
    return await studentModel.findStudentsByFieldName(fieldName)
  } catch (error) {
    throw new Error(error.message)
  }
}


//Lấy theo ID
const getStudentById = async (id, data) => {
  return await studentModel.findStudentById(id, data)
}
const updateStudentById = async (id, data) => {
  return await studentModel.updateStudentById(id, data)
}

export const studentService = {
  getAllStudents,
  searchStudentsByName,
  searchStudentByCode,
  searchStudentsByFieldName,
  getStudentById,
  updateStudentById
}