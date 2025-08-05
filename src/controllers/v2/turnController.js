import { turnService } from '~/services/v2/turnService'

const getTurnsWithFilter = async (req, res) => {
  try {
    const { year, name, start_date, end_date, limit = 10, offset = 0 } = req.query;

    const result = await turnService.getTurnsWithFilter({
      year, name, start_date, end_date,
      limit: Number(limit),
      offset: Number(offset)
    });

    res.status(200).json(result);
  } catch (error) {
    console.error('Error in turnController:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi tìm kiếm đợt' });
  }
};

const updateTurn = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const result = await turnService.updateTurn(id, data);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTurn = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await turnService.deleteTurn(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNewTurn = async (req, res) => {
  try {
    const result = await turnService.createNewTurn(req.body)
    res.status(201).json(result)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const turnController = {
  getTurnsWithFilter,
  updateTurn,
  deleteTurn,
  createNewTurn
};