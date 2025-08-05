import { adminService } from "~/services/v1/adminService"
import { StatusCodes } from "http-status-codes"

//Lấy tất cả admins
const getAllAdmins = async (req, res, next) => {
  try {
    const users = await adminService.getAllAdmins()
    res.status(StatusCodes.OK).json(users)
  } catch (error) {next(error)}
}

//Lấy admin theo tên
const searchAdminsByName = async (req, res, next) => {
  try {
    const name = req.query.name || ''
    const admins = await adminService.searchAdminsByName(name)
    res.status(StatusCodes.OK).json(admins)
  } catch (error) {
    next(error)
  }
}

//Lấy admin theo số điện thoại
const searchAdminsByPhone = async (req, res, next) => {
  try {
    const phone = req.query.phone
    if (!phone) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Phone number query is required.' })
    }
    console.log(phone)
    const results = await adminService.searchAdminsByPhone(phone)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}

//Lấy chi admin theo ID
const getAdminById = async (req, res, next) => {
  const { id } = req.params
  const admin = await adminService.getAdminById(id, req.body)
  res.status(200).json(admin)
}
//Cập nhật admin
const updateAdminById = async (req, res, next) => {
  const { id } = req.params
 
  const updatedAdmin = await adminService.updateAdminById(id, req.body)
  res.status(200).json(updatedAdmin)
}
export const adminController = {
    getAllAdmins,
    searchAdminsByName,
    searchAdminsByPhone,
    getAdminById,
    updateAdminById
}