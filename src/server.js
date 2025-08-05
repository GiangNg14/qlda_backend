
import express from 'express'
import { mapOrder } from '~/utils/sorts.js'
import {env} from '~/config/environment'
import { APIs_V1 } from './routes/v1'
import { APIs_V2 } from './routes/v2'
import { APIs_auth } from './routes/authRoutes'
import { errorHandlingMiddleware } from './middlewares/errorhandlingMiddleware'

const app = express()

app.use(express.json())

//user API auth
app.use('/authRoutes', APIs_auth)

//use API user
app.use('/v1', APIs_V1)

//use API v2
app.use('/v2', APIs_V2)

//Middleware xử lý lỗi tập trung
app.use(errorHandlingMiddleware)


app.listen(env.APP_PORT, env.APP_HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`Hello ${env.AUTHOR}, I am running at ${ env.APP_HOST }:${ env.APP_PORT }/`)
})
