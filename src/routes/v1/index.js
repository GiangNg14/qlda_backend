import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { adminRoutes } from './adminRoutes'
import { userRoutes } from './userRoutes'
import { studentRoutes } from './studentRoutes'
import { tutorRoutes } from './tutorRoutes'
import { memberRoutes } from './memberRoutes'


const Router = express.Router()
// Check APIuser status
Router.get('/status',(req, res) =>{
    res.status(StatusCodes.OK).json({message: 'API users are ready to use.', code: StatusCodes.OK })
})
// Users APIs 
Router.use('/user',userRoutes)

//Admins APIs
Router.use('/admin',adminRoutes)

//Students APIs
Router.use('/student',studentRoutes)

//Tutors APIs
Router.use('/tutor',tutorRoutes)

//Members APIs
Router.use('/member',memberRoutes)

export const APIs_V1 = Router