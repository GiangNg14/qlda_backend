import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { adminValidation } from '~/validations/v1/adminValidation'
import { adminController } from '~/controllers/v1/adminController'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'

const Router = express.Router()

//Lấy tất cả admins
Router.get('/',adminController.getAllAdmins)


//Tìm kiếm admin theo tên
Router.get('/search', adminController.searchAdminsByName)
//tìm kiếm admin theo số điện thoại
Router.get('/search_num', adminController.searchAdminsByPhone)
// Router.route('/admins')
//     .get(userController.getAllAdmins)
//     .post(userValidation.createNewAdmin, userController.createNewAdmin)

Router.route('/:id')
    .get(adminController.getAdminById)
    .put(authMiddleware.verifyToken, authMiddleware.isAdmin, adminValidation.updateAdmin, adminController.updateAdminById)

export const adminRoutes = Router