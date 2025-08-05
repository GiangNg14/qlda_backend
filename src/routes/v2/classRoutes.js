import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { classController } from '~/controllers/v2/classController'
import { classValidation } from '~/validations/v2/classValidation'
const Router = express.Router()

//Lấy tất cả class
Router.route('/')
.get(classController.getAllClasses)
.post(authMiddleware.verifyToken, authMiddleware.isAdmin, classValidation.updateClass, classController.createNewClass)
//Lấy theo tên
Router.route('/name')
.get(classController.searchClassesByName)

Router.get('/field-name',classController.findClassesByAcademicYearName)

Router.route('/:id')
.put(authMiddleware.verifyToken,authMiddleware.isAdmin, classValidation.updateClass, classController.updateClassById)
.delete(authMiddleware.verifyToken, authMiddleware.isAdmin, classController.deleteClassById)



export const classRoutes = Router