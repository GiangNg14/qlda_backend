import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { studentValidation } from '~/validations/v1/studentValidation'
import { studentController } from '~/controllers/v1/studentController'
import { authMiddleware } from '~/middlewares/authMiddleware'


const Router = express.Router()

//Lấy tất cả admins
Router.get('/',studentController.getAllStudents)


//Tìm kiếm sv theo tên
Router.get('/search-name', studentController.searchStudentsByName)
//tìm kiếm sv theo mã sv
Router.get('/search-student-code', studentController.searchStudentByCode)
//Tìm kiếm theo tên ngành
Router.get('/search-field', studentController.getStudentsByFieldName)

//Cập nhật student
Router.route('/:id')
    .get(studentController.getStudentById)
    .put(authMiddleware.verifyToken, authMiddleware.isAdmin, studentValidation.updateStudent, studentController.updateStudentById)


export const studentRoutes = Router