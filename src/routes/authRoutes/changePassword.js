import express from "express"
import { authMiddleware } from "~/middlewares/authMiddleware"
import { userController } from "~/controllers/v1/userController"



const Router = express.Router()

Router.get('/',authMiddleware.verifyToken, userController.changePassword)

export const changePasswordRoutes = Router