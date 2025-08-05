import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { groupController } from '~/controllers/v2/groupController'
import { groupValidation } from '~/validations/v2/groupValidation'



const Router = express.Router()

//Lấy tất cả theme
Router.route('/')
.get(groupController.searchGroups)
.post(authMiddleware.verifyToken,authMiddleware.isTutor, groupValidation.createGroupValidation, groupController.createGroup)
.delete(authMiddleware.verifyToken, authMiddleware.isTutor, groupController.removeStudentFromGroup)
Router.route('/:id')

Router.put('/assign-leader', authMiddleware.verifyToken, authMiddleware.isTutor, groupController.assignGroupLeader)
Router.put('/update-score',authMiddleware.verifyToken, authMiddleware.isTutor, groupController.updateStudentScore)
Router.put('/update-status-result', authMiddleware.verifyToken, authMiddleware.isTutor, groupController.updateStudentStatusResult)
export const groupRoutes = Router