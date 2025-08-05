import express from "express"
import { loginController } from "~/controllers/v1/loginController"

const Router = express.Router()

Router.get('/', loginController.login)

export const loginRoutes = Router