const mysql = require('mysql2/promise');
import { env } from './environment';

// Tạo kết nối
const pool = mysql.createPool({
  host: env.APP_HOST,       // hoặc 127.0.0.1
  user: env.DB_USER,            // Tên user MySQL
  password: env.DB_PASS, // Mật khẩu
  database: env.DATABASE_NAME, // Tên CSDL
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const checkConnection = async () => {
  try {
    const connection = await db.pool.getConnection();
    console.log("Database Connection Successfull!")
    connection.release()
  } catch (error) {
    console.log("Error connectiong to database!")
    throw error
  }
}

export const db = {pool, checkConnection}