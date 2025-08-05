import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { tutorController } from '~/controllers/v1/tutorController'
import { tutorValidation } from '~/validations/v1/tutorValidation'
import { authMiddleware } from '~/middlewares/authMiddleware'
const Router = express.Router()

//Lấy tất cả admins
Router.route('/:id')
.get(tutorController.getTutorById)
.put(authMiddleware.verifyToken, authMiddleware.isAdmin, tutorValidation.updateTutor, tutorController.updateTutorById)


export const tutorRoutes = Router