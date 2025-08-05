import Joi from 'joi'
import { db } from '~/config/db'

const USER_COLLECTION_NAME = 'users'

const USER_COLLECTION_SCHEMA = Joi.object({
  email: Joi.string().required().min(6).max(50).trim().strict(),
  password: Joi.string().required().min(6).max(50).strict(),
  role: Joi.string().valid('Admin', 'Tutor', 'Student').required(),
  createdAt: Joi.date().timestamp('javascript').default(Date.now)
}).unknown(true)

//get all user
const getAll = async () => {
  try {
    const [rows] = await db.pool.query('SELECT * FROM users');
    return rows;
  } catch (error) {
    throw new Error('Database error when fetching users: ' + error.message);
  }
};

//get all user là student
const getAllStudents = async () => {
  try {
    const [rows] = await db.pool.query('SELECT * FROM users where user_role = 3');
    return rows;
  } catch (error) {
    throw new Error('Database error when fetching users: ' + error.message);
  }
};

//get all user là giáo sư
const getAllTutors = async () => {
  try {
    const [rows] = await db.pool.query('SELECT * FROM users where user_role = 2');
    return rows;
  } catch (error) {
    throw new Error('Database error when fetching users: ' + error.message);
  }
};

//get all user là admin
const getAllAdmins = async () => {
  try {
    const [rows] = await db.pool.query('SELECT * FROM users where user_role = 1');
    return rows;
  } catch (error) {
    throw new Error('Database error when fetching users: ' + error.message);
  }
};

//Tạo mới user
const createNewUser = async (data) => {
  try {
    const validatedData = await USER_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })

    const { email, password, role } = validatedData
   // Chuyển đổi role thành số nếu bạn đang dùng dạng số trong MySQL
    const roleMap = {
      Admin: 1,
      Tutor: 2,
      Student: 3
    }
    const roleId = roleMap[role]

    // Insert user vào bảng users
    const [result] = await db.pool.query(
      `INSERT INTO users (email, user_password, user_role, created_at) VALUES (?, ?, ?, NOW())`,
      [email, password, roleId]
    )

    return {
      id: result.insertId,
      ...validatedData
    }
  } catch (error) {
    throw new Error(error)
  }
}

//Đổi mật khẩu
const findById = async (user_id) => {
  const [rows] = await db.pool.query(`SELECT * FROM users WHERE user_id = ?`, [user_id])
  return rows[0]
}

const updatePassword = async (user_id, newPassword) => {
  const [result] = await db.pool.query(
    `UPDATE users SET user_password = ? WHERE user_id = ?`,
    [newPassword, user_id]
  )
  return result
}

//Login
const findByEmail = async (email) => {
  const [rows] = await db.pool.query(`SELECT * FROM users WHERE email = ?`, [email])
  console.log('[DEBUG] user from DB:', [rows])
  return rows[0]
}


export const userModel = {
  USER_COLLECTION_NAME,
  USER_COLLECTION_SCHEMA,
  createNewUser,
  getAll,
  getAllStudents,
  getAllTutors,
  getAllAdmins,
  findById,
  updatePassword,
  findByEmail
}
