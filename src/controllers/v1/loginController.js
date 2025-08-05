import { StatusCodes } from 'http-status-codes'
import { userService } from '~/services/v1/userService'
import { generateToken } from '~/utils/jwtHelper'

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const user = await userService.verifyLogin(email, password)

    const token = generateToken({ user_id: user.user_id, email: user.email, role: user.user_role })

    res.status(StatusCodes.OK).json({
      accessToken: token,
      user: {
        user_id: user.user_id,
        email: user.email,
        role: user.user_role
      }
    })
    
  } catch (error) {
    next(error)
  }
}

export const loginController = {
  login
}
