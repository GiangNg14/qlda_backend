import { groupModel } from "~/models/v2/groupModel";

const getGroupsWithFilter = async (filters, limit = 10, offset = 0) => {
  try {
    const groups = await groupModel.searchGroups(filters, limit, offset);
    return groups;
  } catch (error) {
    throw new Error('Lỗi khi truy vấn nhóm: ' + error.message);
  }
};


const createGroup = async (data) => {
  const { name, turn_id, theme_id, student_ids } = data;

  // 1. Tạo nhóm
  const result = await groupModel.createGroup({ name, turn_id, theme_id });
  const group_id = result.insertId;

  // 2. Gán sinh viên vào nhóm (nếu có)
  if (Array.isArray(student_ids) && student_ids.length > 0) {
    await groupModel.addStudentsToGroup(group_id, student_ids);
  }

  return { group_id, name, turn_id, theme_id, student_count: student_ids?.length || 0 };
};


/**SỬA */
const removeStudentFromGroup = async (group_id, student_id) => {
  await groupModel.removeStudentFromGroup(group_id, student_id);
};
const assignLeader = async (group_id, student_id) => {
  await groupModel.assignGroupLeader(group_id, student_id);
};
const updateScore = async (group_id, student_id, score) => {
  return await groupModel.updateStudentScore(group_id, student_id, score);
};
const updateStudentStatusResult = async (group_id, student_id, status, theme_result) => {
  return await groupModel.updateStudentStatusResult(group_id, student_id, status, theme_result);
};
export const groupService = {
  getGroupsWithFilter,
  createGroup,
  removeStudentFromGroup,
  assignLeader,
  updateScore,
  updateStudentStatusResult
};
