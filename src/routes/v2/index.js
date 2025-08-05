import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { fieldRoutes } from './fieldRoutes'
import { academicYearRoutes } from './academicYearRoutes'
import { classRoutes } from './classRoutes'
import {  themeRoutes } from './themeRoutes'
import { themeByYearRoutes } from './themeByYearRoutes'
import { turnRoutes } from './turnRoutes'
import { groupRoutes } from './groupRoutes'

const Router = express.Router()

Router.get('/status',(req, res) =>{
    res.status(StatusCodes.OK).json({message: 'API users are ready to use.', code: StatusCodes.OK })
})

Router.use('/field',fieldRoutes)
Router.use('/academic-year',academicYearRoutes)
Router.use('/class',classRoutes)
Router.use('/theme',themeRoutes)
Router.use('/theme-by-year',themeByYearRoutes)
Router.use('/turn',turnRoutes)
Router.use('/group',groupRoutes)

export const APIs_V2 = Router