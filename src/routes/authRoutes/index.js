import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { changePasswordRoutes } from './changePassword'
import { loginRoutes } from './loginRoutes'


const Router = express.Router()
// Check APIuser status
Router.get('/status',(req, res) =>{
    res.status(StatusCodes.OK).json({message: 'API users are ready to use.', code: StatusCodes.OK })
})
// ChangePassword API
Router.use('/change-password',changePasswordRoutes)
//Login
Router.use('/login',loginRoutes)

export const APIs_auth = Router