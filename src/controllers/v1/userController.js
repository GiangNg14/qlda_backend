import { StatusCodes } from "http-status-codes";
import ApiError from "~/utils/ApiError";
import { userService } from "~/services/v1/userService";

//Lấy tất cả user
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers()
    res.status(StatusCodes.OK).json(users)
  } catch (error) {next(error)}
}

//Lấy tất cả user là sinh viên
const getAllStudents = async (req, res, next) => {
  try {
    const users = await userService.getAllStudents()
    res.status(StatusCodes.OK).json(users)
  } catch (error) {next(error)}
}

//Lấy tất cả user là giáo sư
const getAllTutors = async (req, res, next) => {
  try {
    const users = await userService.getAllTutors()
    res.status(StatusCodes.OK).json(users)
  } catch (error) {next(error)}
}

//Lấy tất cả user là giáo sư
const getAllAdmins = async (req, res, next) => {
  try {
    const users = await userService.getAllAdmins()
    res.status(StatusCodes.OK).json(users)
  } catch (error) {next(error)}
}

//Tạo mới sinh viên
const createNewStudent = async (req, res, next) => {
    try {
        //Điều hướng service
        const result = await userService.createStudent(req.body)
        //Có kết quả thì trả về phía client
        res.status(StatusCodes.CREATED).json(result)
    } catch (error) { next(error) }
}

const createNewTutor = async (req, res, next) => {
    try {
        //Điều hướng service
        const result = await userService.createNewTutor(req.body)
        //Có kết quả thì trả về phía client
        res.status(StatusCodes.CREATED).json(result)
    } catch (error) { next(error) }
}

const createNewAdmin = async (req, res, next) => {
    try {
        //Điều hướng service
        const result = await userService.createNewAdmin(req.body)
        //Có kết quả thì trả về phía client
        res.status(StatusCodes.CREATED).json(result)
    } catch (error) { next(error) }
}

//Lấy chi tiết user
const getDetails = async (req, res, next) => {
    try {
        // console.log('req.params: ', req.params)
        const boardID = req.params.id
        //Điều hướng service
        const board = await boardService.getDetails(boardID)
        //Có kết quả thì trả về phía client
        res.status(StatusCodes.OK).json(board)
    } catch (error) { next(error) }
}

//Đổi mật khẩu
const changePassword = async (req, res, next) => {
  try {
    const user_id = req.user.user_id
    const { oldPassword, newPassword } = req.body
    const result = await userService.changePassword(user_id, oldPassword, newPassword)
    res.status(StatusCodes.OK).json(result)
  } catch (error) {
    next(error)
  }
}
export const userController = {
    createNewStudent,
    getDetails,
    getAllUsers,
    getAllStudents,
    getAllTutors,
    getAllAdmins,
    createNewTutor,
    createNewAdmin,
    changePassword
}
