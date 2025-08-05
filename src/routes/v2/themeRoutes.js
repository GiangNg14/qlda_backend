import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { fieldController } from '~/controllers/v2/fieldController'
import { themeController } from '~/controllers/v2/themeController'
import { themeValidation } from '~/validations/v2/themeValidation'

const Router = express.Router()

//Lấy tất cả theme
Router.route('/')
.get(themeController.getAllThemes)
.post(authMiddleware.verifyToken, authMiddleware.isAdmin, themeValidation.updateThemeValidation, themeController.createNewTheme)

Router.get('/search', themeController.searchThemes)
//Lấy theo tên
Router.get('/field-name',fieldController.searchFieldsByName)
//Lấy theo ID
Router.route('/:id')
.put(authMiddleware.verifyToken,authMiddleware.isAdmin, themeValidation.updateThemeValidation, themeController.updateThemeById)
.delete(authMiddleware.verifyToken, authMiddleware.isAdmin, themeController.deleteThemeById)
export const themeRoutes = Router