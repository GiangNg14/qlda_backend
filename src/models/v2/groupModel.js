import { db } from "~/config/db";

const searchGroups = async (filters, limit, offset) => {
  const { turn_name, group_name, theme_name, member_count } = filters;

  const [rows] = await db.pool.query(`
  SELECT 
    g.id AS group_id,
    g.name AS group_name,
    t.turn_name,
    th.theme_name,
    COUNT(gd.student_id) AS member_count
  FROM theme_groups g
  JOIN turns t ON g.turn_id = t.id
  JOIN themes th ON g.theme_id = th.theme_id
  LEFT JOIN group_details gd ON g.id = gd.group_id
  WHERE
    (? IS NULL OR t.turn_name LIKE ?)
    AND (? IS NULL OR g.name LIKE ?)
    AND (? IS NULL OR th.theme_name LIKE ?)
  GROUP BY g.id, g.name, t.turn_name, th.theme_name
  HAVING (? IS NULL OR member_count = ?)
  ORDER BY g.id DESC
  LIMIT ? OFFSET ?
`, [
  turn_name, `%${turn_name}%`,
  group_name, `%${group_name}%`,
  theme_name, `%${theme_name}%`,
  member_count, member_count,
  limit, offset
]);

  return rows;
};

/**THÊM */
// Tạo nhóm mới
const createGroup = async ({ name, turn_id, theme_id }) => {
  const [result] = await db.pool.query(
    `INSERT INTO theme_groups (name, turn_id, theme_id) VALUES (?, ?, ?)`,
    [name, turn_id, theme_id]
  );
  return result;
};

// Gán nhiều sinh viên vào nhóm
const addStudentsToGroup = async (group_id, student_ids) => {
  const values = student_ids.map(student_id => [group_id, student_id]);
  await db.pool.query(
    `INSERT INTO group_details (group_id, student_id) VALUES ?`,
    [values]
  );
};

/**SỬA */
//Xóa thành viên
const removeStudentFromGroup = async (group_id, student_id) => {
  await db.pool.query(
    `DELETE FROM group_details WHERE group_id = ? AND student_id = ?`,
    [group_id, student_id]
  );
};
//Set trưởng nhóm
const assignGroupLeader = async (group_id, student_id) => {
  const connection = await db.pool.getConnection();
  try {
    await connection.beginTransaction();

    // Bỏ trưởng nhóm cũ (nếu có)
    await connection.query(
      `UPDATE group_details SET is_leader = FALSE WHERE group_id = ?`,
      [group_id]
    );

    // Gán trưởng nhóm mới
    await connection.query(
      `UPDATE group_details SET is_leader = TRUE WHERE group_id = ? AND student_id = ?`,
      [group_id, student_id]
    );

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw new Error('Lỗi khi phân trưởng nhóm: ' + error.message);
  } finally {
    connection.release();
  }
};
//Cập nhật điểm
const updateStudentScore = async (group_id, student_id, score) => {
  try {
    const [result] = await db.pool.query(
      `UPDATE group_details
       SET score = ?
       WHERE group_id = ? AND student_id = ?`,
      [score, group_id, student_id]
    );

    if (result.affectedRows === 0) {
      throw new Error('Không tìm thấy sinh viên trong nhóm để cập nhật điểm');
    }

    return result;
  } catch (error) {
    throw new Error('Lỗi khi cập nhật điểm sinh viên: ' + error.message);
  }
};
//Cập nhật kết quả-trạng thái
const updateStudentStatusResult = async (group_id, student_id, status, theme_result) => {
  try {
    const [result] = await db.pool.query(
      `UPDATE group_details
       SET status = ?, theme_result = ?
       WHERE group_id = ? AND student_id = ?`,
      [status, theme_result, group_id, student_id]
    );

    if (result.affectedRows === 0) {
      throw new Error('Không tìm thấy sinh viên trong nhóm để cập nhật điểm');
    }

    return result;
  } catch (error) {
    throw new Error('Lỗi khi cập nhật trạng thái và kết quả sinh viên: ' + error.message);
  }
};

export const groupModel = {
  searchGroups,
  createGroup,
  addStudentsToGroup,
  removeStudentFromGroup,
  assignGroupLeader,
  updateStudentScore,
  updateStudentStatusResult
};
