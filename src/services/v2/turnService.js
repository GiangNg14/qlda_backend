import { turnModel } from "~/models/v2/turnModel";

const getTurnsWithFilter = async (filterOptions) => {
  return await turnModel.getTurnsWithFilter(filterOptions);
};

const updateTurn = async (id, data) => {
  const affectedRows = await turnModel.updateTurn(id, data);
  if (affectedRows === 0) {
    throw new Error('Không tìm thấy đợt để cập nhật');
  }
  return { message: 'Cập nhật đợt thành công' };
};

const deleteTurn = async (id) => {
  const affectedRows = await turnModel.deleteTurn(id);
  if (affectedRows === 0) {
    throw new Error('Không tìm thấy đợt để xóa');
  }
  return { message: 'Xóa đợt thành công' };
};

const createNewTurn = async (data) => {
  try {
    const result = await turnModel.createNewTurn(data)
    return {
      message: 'Tạo đợt thành công',
      turn_id: result.insertId
    }
  } catch (error) {
    throw new Error('Database error when creating new turn: ' + error.message)
  }
}


export const turnService ={
    getTurnsWithFilter,
    updateTurn,
    deleteTurn,
    createNewTurn
}