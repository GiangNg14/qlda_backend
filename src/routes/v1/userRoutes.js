import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { userValidation } from '~/validations/v1/userValidation'
import {userController}  from '~/controllers/v1/userController'
import { authMiddleware } from '~/middlewares/authMiddleware'

const Router = express.Router()

Router.get('/',userController.getAllUsers)

Router.route('/students')
    .get(userController.getAllStudents)
    .post(userValidation.createNewStudent, userController.createNewStudent)

Router.route('/tutors')
    .get(userController.getAllTutors)
    .post(userValidation.createNewTutor, userController.createNewTutor)

Router.route('/admins')
    .get(userController.getAllAdmins)
    .post(userValidation.createNewAdmin, userController.createNewAdmin)

Router.route('/:id')
    .get(userController.getDetails)
    .put(userValidation.createNewStudent, userController.createNewStudent)



export const userRoutes = Router