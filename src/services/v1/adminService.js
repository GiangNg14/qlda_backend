import { adminModel } from "~/models/v1/adminModel"

const getAllAdmins = async () => {
  try {
    const admin = await adminModel.getAllAdmins()
    return admin
  } catch (error) { throw new Error(error) }
}

const searchAdminsByName = async (name) => {
  return await adminModel.findAdminsByName(name)
}

//TÌm kiếm theo số điện thoại
const searchAdminsByPhone = async (phone) => {
  try {
    return await adminModel.findAdminsByPhoneNumber(phone)
  } catch (error) {
    throw new Error(error.message)
  }
}

//Lấy theo ID
const getAdminById = async (id, data) => {
  return await adminModel.findAdminById(id, data)
}
const updateAdminById = async (id, data) => {
  return await adminModel.updateAdminById(id, data)
}

export const adminService = {
  getAllAdmins,
  searchAdminsByName,
  searchAdminsByPhone,
  getAdminById,
  updateAdminById
}