import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { themeByYearController } from '~/controllers/v2/themeByYearController'
import { themeByYearValidation } from '~/validations/v2/themeByYearValidation'

const Router = express.Router()

//Lấy tất cả theme
Router.route('/')
.get(themeByYearController.getThemesByYearWithFilter)
.post(authMiddleware.verifyToken,authMiddleware.isAdmin,themeByYearValidation.createThemeByYearValidation, themeByYearController.createNewThemeByYear)
Router.route('/:id')
.put(authMiddleware.verifyToken,authMiddleware.isAdmin, themeByYearValidation.createThemeByYearValidation, themeByYearController.updateThemeByYear)

Router.delete('/aca-year-id/:academic_year_id',authMiddleware.verifyToken,authMiddleware.isAdmin,themeByYearController.deleteThemeByYear)
export const themeByYearRoutes = Router