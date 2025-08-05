import ApiError from '~/utils/ApiError'
import { StatusCodes } from 'http-status-codes'
import { studentModel } from '~/models/v1/studentModel'
import { userModel } from '~/models/v1/userModel' 
import { tutorModel } from '~/models/v1/tutorModel'
import { adminModel } from '~/models/v1/adminModel'

//Get all users
const getAllUsers = async () => {
  try {
    const users = await userModel.getAll()
    return users
  } catch (error) {throw new Error(error)}
}

//Get all user là student
const getAllStudents = async () => {
  try {
    const students = await userModel.getAllStudents()
    return students
  } catch (error) {throw new Error(error)}
}

//Get all user là tutor
const getAllTutors = async () => {
  try {
    const tutors = await userModel.getAllTutors()
    return tutors
  } catch (error) {throw new Error(error)}
}

//Get all user là admin
const getAllAdmins = async () => {
  try {
    const admin = await userModel.getAllAdmins()
    return admin
  } catch (error) {throw new Error(error)}
}

// Tạo user là student (cho phép truyền role)
const createStudent = async (data) => {
  // 1. Kiểm tra email đã tồn tại chưa
  const existed = await userModel.findByEmail(data.email)
  if (existed) {
    throw new ApiError(StatusCodes.CONFLICT, 'Email already exists')
  }
  // 2. Tạo user mới
  const newUser = await userModel.createNewUser({
    email: data.email,
    password: data.password,
    role: data.role || 'Student' // Mặc định là Student nếu không truyền
  })
  // 3. Tạo student gắn với user vừa tạo
  const newStudent = await studentModel.createNewStudent({
  student_code: data.student_code,
  name: data.name, // ✅ dùng name (đồng bộ với schema)
  dateOfBirth: data.dateOfBirth,
  phone_number: data.phone_number,
  address: data.address,
  gender: data.gender,
  field_id: data.field_id,
  academic_year_id: data.academic_year_id,
  class_id: data.class_id,
  avatar: data.avatar,
  note: data.note,
  user_id: newUser.id // ✅ truyền đúng khóa ngoại
});
  console.log('[DEBUG] Updating student with user_id:', newUser.id)
  return { user: newUser, student: newStudent }
}

const createNewTutor = async (data) => {
  // 1. Kiểm tra email đã tồn tại chưa
  const existed = await userModel.findByUsernameOrEmail(data.email)
  if (existed) {
    throw new ApiError(StatusCodes.CONFLICT, 'Email already exists')
  }
  // 2. Tạo user mới với role Tutor
  const newUser = await userModel.createNewUser({
    email: data.email,
    password: data.password,
    role: data.role || 'Tutor'
  })
  // 3. Tạo tutor gắn với user
  const newTutor = await tutorModel.createNewTutor({
    name: data.name,
    date_of_birth: data.date_of_birth,
    phone_number: data.phone_number,
    address: data.address,
    gender: data.gender,
    tutor_type: data.tutor_type,
    note: data.note,
    field_id: data.field_id,
    user_id: newUser.id
  })
  return { user: newUser, tutor: newTutor }
}
// Tạo user là Manager (Admin)
const createNewAdmin = async (data) => {
  // 1. Kiểm tra email đã tồn tại chưa
  const existed = await userModel.findByUsernameOrEmail(data.email)
  if (existed) {
    throw new ApiError(StatusCodes.CONFLICT, 'Email already exists')
  }
  // 2. Tạo user mới với role Admin
  const newUser = await userModel.createNewUser({
    email: data.email,
    password: data.password,
    role: data.role || 'Admin' // Mặc định là Admin nếu không truyền
  })
  // 3. Tạo manager gắn với user
  const newAdmin = await adminModel.createNewAdmin({
    name: data.name,
    date_of_birth: data.date_of_birth,
    address: data.address,
    gender: data.gender,
    phone_number: data.phone_number,
    work_at: data.work_at,
    avatar_url: data.avatar_url,
    note: data.note,
    user_id: newUser.id
  })
  return { user: newUser, admin: newAdmin }
}
//Đổi mật khẩu
const changePassword = async (user_id, oldPassword, newPassword) => {
  const user = await userModel.findById(user_id)
  if (!user) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'User not found')
  }
  // So sánh mật khẩu cũ
  if (user.user_password !== oldPassword) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Old password is incorrect')
  }
  // Cập nhật mật khẩu mới
  await userModel.updatePassword(user_id, newPassword)
  return { message: 'Password updated successfully' }
}

//Login
const verifyLogin = async (email, password) => {
  const user = await userModel.findByEmail(email)
  if (!user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid email or password')
  }
  if (user.user_password !== password) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid password')
  }
  return user
}

export const userService = {
  createStudent,
  getAllUsers,
  getAllStudents,
  getAllTutors,
  getAllAdmins,
  createNewTutor,
  createNewAdmin,
  changePassword,
  verifyLogin
}
