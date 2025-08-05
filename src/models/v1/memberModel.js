import { db } from '~/config/db'

const getAllMembers = async () => {
  try {
    const [rows] = await db.pool.query(`
    SELECT u.user_id, s.name, s.phone_number AS phone_number, u.email, s.address, s.gender, s.date_of_birth AS date_of_birth, 'Student' AS role
    FROM students s
    JOIN users u ON u.user_id = s.user_id
    UNION
    SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth AS date_of_birth, 'Manager' AS role
    FROM managers m
    JOIN users u ON u.user_id = m.user_id
    UNION
    SELECT u.user_id, t.name, t.phone_number AS phone_number, u.email, t.address, t.gender, t.date_of_birth AS date_of_birth, 'Tutor' AS role
    FROM tutors t
    JOIN users u ON u.user_id = t.user_id
  `)
    return rows
  } catch (error) {
    throw new Error('Database error when fetching users: ' + error.message);
  }
};

//Tìm kiếm admin theo số điện thoại
const findMemsByPhoneNumber = async (phone) => {
  try {
    const keyword = `%${phone.trim()}%`
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, s.name, s.phone_number, u.email, s.address, s.gender, s.date_of_birth, 'Student' AS role
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE s.phone_number LIKE ?
      
      UNION

      SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth, 'Manager' AS role
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE m.phone_number LIKE ?

      UNION

      SELECT u.user_id, t.name, t.phone_number, u.email, t.address, t.gender, t.date_of_birth, 'Tutor' AS role
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE t.phone_number LIKE ?
      `,
      [keyword, keyword, keyword]
    )

    return rows
  } catch (error) {
    throw new Error('Database error when searching members by phone number: ' + error.message)
  }
}

// Tìm kiếm member theo email
const findMemsByEmail = async (email) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, s.name, s.phone_number, u.email, s.address, s.gender, s.date_of_birth, 'Student' AS role
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE u.email LIKE CONCAT('%', ?, '%')

      UNION

      SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth, 'Manager' AS role
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE u.email LIKE CONCAT('%', ?, '%')

      UNION

      SELECT u.user_id, t.name, t.phone_number, u.email, t.address, t.gender, t.date_of_birth, 'Tutor' AS role
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE u.email LIKE CONCAT('%', ?, '%')
      `,
      [email, email, email]
    )

    return rows
  } catch (error) {
    throw new Error('Database error when searching members by email: ' + error.message)
  }
}

//Tìm kiếm theo địa chỉ
const findMemsByAddress = async (address) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, s.name, s.phone_number, u.email, s.address, s.gender, s.date_of_birth, 'Student' AS role
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE s.address LIKE CONCAT('%', ?, '%')

      UNION

      SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth, 'Manager' AS role
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE m.address LIKE CONCAT('%', ?, '%')

      UNION

      SELECT u.user_id, t.name, t.phone_number, u.email, t.address, t.gender, t.date_of_birth, 'Tutor' AS role
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE t.address LIKE CONCAT('%', ?, '%')
      `,
      [address, address, address]
    )

    return rows
  } catch (error) {
    throw new Error('Database error when searching members by address: ' + error.message)
  }
}

//Tìm kiếm theo giới tính
const findMemsByGender = async (gender) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, s.name, s.phone_number, u.email, s.address, s.gender, s.date_of_birth, 'Student' AS role
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE s.gender = ?

      UNION

      SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth, 'Manager' AS role
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE m.gender = ?

      UNION

      SELECT u.user_id, t.name, t.phone_number, u.email, t.address, t.gender, t.date_of_birth, 'Tutor' AS role
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE t.gender = ?
      `,
      [gender, gender, gender]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when searching members by gender: ' + error.message)
  }
}

const findMemsByDOB = async (dateOfBirth) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, s.name, s.phone_number, u.email, s.address, s.gender, s.date_of_birth, 'Student' AS role
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE DATE(s.date_of_birth) = ?

      UNION

      SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth, 'Manager' AS role
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE DATE(m.date_of_birth) = ?

      UNION

      SELECT u.user_id, t.name, t.phone_number, u.email, t.address, t.gender, t.date_of_birth, 'Tutor' AS role
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE DATE(t.date_of_birth) = ?
      `,
      [dateOfBirth, dateOfBirth, dateOfBirth]
    )
    return rows
  } catch (error) {
    throw new Error('Database error when searching members by date of birth: ' + error.message)
  }
}

//Tìm theo ID
const findMemberById = async (user_id) => {
  try {
    const [rows] = await db.pool.query(
      `
      SELECT u.user_id, s.name, s.phone_number, u.email, s.address, s.gender, s.date_of_birth, 'Student' AS role
      FROM students s
      JOIN users u ON u.user_id = s.user_id
      WHERE u.user_id = ?

      UNION

      SELECT u.user_id, m.name, m.phone_number, u.email, m.address, m.gender, m.date_of_birth, 'Manager' AS role
      FROM managers m
      JOIN users u ON u.user_id = m.user_id
      WHERE u.user_id = ?

      UNION

      SELECT u.user_id, t.name, t.phone_number, u.email, t.address, t.gender, t.date_of_birth, 'Tutor' AS role
      FROM tutors t
      JOIN users u ON u.user_id = t.user_id
      WHERE u.user_id = ?
      `,
      [user_id, user_id, user_id]
    )
    return rows[0] || null
  } catch (error) {
    throw new Error('Database error when searching member by ID: ' + error.message)
  }
}

//update
const updateMemberById = async (user_id, data) => {
  try {
    const [[user]] = await db.pool.query(
      'select user_role from users where user_id = ?',
      [user_id]
    )
    if (!user) throw new Error('User not found')

    let updateQuery = ''
    let updateParams = []

    switch (user.user_role) {
      case 1: //Admin
        updateQuery = 'update managers set name =?, phone_number=?, address=?, gender=?, date_of_birth=? where user_id=?'
        uodateParams = [data.name, data.phone_number, data.address, data.gender, data.date_of_birth, user_id]
        break
      case 2://Tutor
        updateQuery = `
          UPDATE tutors SET name = ?, phone_number = ?, address = ?, gender = ?, date_of_birth = ?
          WHERE user_id = ?
        `
        updateParams = [data.name, data.phone_number, data.address, data.gender, data.date_of_birth, user_id]
        break
      case 3: // Student
        updateQuery = `
          UPDATE students SET name = ?, phone_number = ?, address = ?, gender = ?, date_of_birth = ?
          WHERE user_id = ?
        `
        updateParams = [data.name, data.phone_number, data.address, data.gender, data.date_of_birth, user_id]
        break
      default:
        throw new Error('Unsupported role for update.')
    }

    await db.pool.query(updateQuery, updateParams)
    return { message: 'Update successful', user_id }
  } catch (error) {
    throw new Error('Database error when updating member: ' + error.message)
  }
}
export const memberModel = {
  getAllMembers,
  findMemsByPhoneNumber,
  findMemsByEmail,
  findMemsByAddress,
  findMemsByGender,
  findMemsByDOB,
  findMemberById,
  updateMemberById
}