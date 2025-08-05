import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { academicYearController } from '~/controllers/v2/academicYearController'
import { academicYearValidation } from '~/validations/v2/academicYearValidation'

const Router = express.Router()

//Lấy tất cả field
Router.route('/')
.get(academicYearController.getAllAcdemicYears)
.post(authMiddleware.verifyToken, authMiddleware.isAdmin, academicYearValidation.updateAcaYear, academicYearController.createNewAcaYear)
//Lấy theo tên
Router.route('/:name')
.get(academicYearController.searchAcaYearsByName)
.delete(authMiddleware.verifyToken,authMiddleware.isAdmin, academicYearController.deleteAcademicYearByName)

Router.route('/update/:name')
.put(authMiddleware.verifyToken,authMiddleware.isAdmin, academicYearValidation.updateAcaYear, academicYearController.updateAcaYearByName)



export const academicYearRoutes = Router