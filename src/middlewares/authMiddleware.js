import jwt from 'jsonwebtoken'
import { StatusCodes } from 'http-status-codes'
import ApiError from '~/utils/ApiError'

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, 'No token provided'))
  }

  const token = authHeader.split(' ')[1]
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return next(new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid token'))
    }
    req.user = decoded
    next()
  })
}

//Check đăng nhập là admin
const isAdmin = (req, res, next) => {
  const { id } = req.params
  const user = req.user

  if (Number(id) !== user.user_id && user.role !== 1) {
    return res.status(403).json({ message: 'Forbidden: You are not allowed to perform this action.' })
  }

  next()
}

const isTutor = (req, res, next) => {
  const { id } = req.params
  const user = req.user

  if (Number(id) !== user.user_id && user.role !== 2) {
    return res.status(403).json({ message: 'Forbidden: You are not allowed to perform this action.' })
  }

  next()
}

export const authMiddleware = {
  verifyToken,
  isAdmin,
  isTutor
}
