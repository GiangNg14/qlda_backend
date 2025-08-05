import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { fieldController } from '~/controllers/v2/fieldController'
import { fieldValidation } from '~/validations/v2/fieldValidation'

const Router = express.Router()

//Lấy tất cả field
Router.route('/')
.get(fieldController.getAllFields)
.post(authMiddleware.verifyToken, authMiddleware.isAdmin, fieldValidation.updateField, fieldController.createNewField)
//Lấy theo tên
Router.get('/field-name',fieldController.searchFieldsByName)
//Lấy theo ID
Router.route('/:id')
.get(fieldController.getFieldById)
.put(authMiddleware.verifyToken,authMiddleware.isAdmin, fieldValidation.updateField, fieldController.updateFieldById)

export const fieldRoutes = Router