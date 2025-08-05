import express from 'express'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { verify } from 'jsonwebtoken'
import { turnController } from '~/controllers/v2/turnController'
import { turnValidation } from '~/validations/v2/turnValidation'


const Router = express.Router()

//Lấy tất cả theme
Router.route('/')
.get(turnController.getTurnsWithFilter)
.post(authMiddleware.verifyToken, authMiddleware.isAdmin, turnValidation.createTurnValidation,turnController.createNewTurn)

Router.route('/:id')
.put(authMiddleware.verifyToken,authMiddleware.isAdmin, turnValidation.updateTurnValidation, turnController.updateTurn)
.delete(authMiddleware.verifyToken,authMiddleware.isAdmin, turnController.deleteTurn)
export const turnRoutes = Router