import { groupService } from '~/services/v2/groupService';

const searchGroups = async (req, res) => {
  try {
    const { turn_name, group_name, theme_name, member_count, limit = 10, offset = 0 } = req.query;

    const filters = { turn_name, group_name, theme_name, member_count };
    const groups = await groupService.getGroupsWithFilter(filters, parseInt(limit), parseInt(offset));

    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createGroup = async (req, res) => {
  try {
    const newGroup = await groupService.createGroup(req.body);
    res.status(201).json({ message: 'Tạo nhóm thành công', data: newGroup });
  } catch (error) {
    console.error('Lỗi tạo nhóm:', error);
    res.status(500).json({ message: 'Lỗi server khi tạo nhóm' });
  }
};
/**SỬA */
const removeStudentFromGroup = async (req, res) => {
  const { group_id, student_id } = req.body;

  try {
    await groupService.removeStudentFromGroup(group_id, student_id);
    res.status(200).json({ message: 'Xóa sinh viên khỏi nhóm thành công' });
  } catch (error) {
    console.error('Lỗi xóa sinh viên khỏi nhóm:', error);
    res.status(500).json({ message: 'Lỗi server khi xóa sinh viên' });
  }
};
const assignGroupLeader = async (req, res) => {
  const { group_id, student_id } = req.body;

  try {
    await groupService.assignLeader(group_id, student_id);
    res.status(200).json({ message: 'Phân trưởng nhóm thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server khi phân trưởng nhóm' });
  }
};

const updateStudentScore = async (req, res) => {
  const { group_id, student_id, score } = req.body;

  try {
    await groupService.updateScore(group_id, student_id, score);
    res.status(200).json({ message: 'Cập nhật điểm thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const updateStudentStatusResult = async (req, res) => {
  const { group_id, student_id, status, theme_result } = req.body;

  try {
    await groupService.updateStudentStatusResult(group_id, student_id, status, theme_result);
    res.status(200).json({ message: 'Cập nhật trạng thái và kết quả thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};


export const groupController = {
  searchGroups,
  createGroup,
  removeStudentFromGroup,
  assignGroupLeader,
  updateStudentScore,
  updateStudentStatusResult
};
