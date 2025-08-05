
import { StatusCodes } from "http-status-codes"
import { themeByYearService } from "~/services/v2/themeByYearService";

/** TÌM KIẾM **/
const getThemesByYearWithFilter = async (req, res, next) => {
  try {
    const { year, created_at, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const data = await themeByYearService.getThemesByYearWithFilter({
      year,
      created_at,
      limit: Number(limit),
      offset: Number(offset)
    });

    const result = data.map(row => ({
      ...row,
      created_at: new Date(row.created_at).toLocaleDateString('vi-VN')
    }));

    res.status(200).json({
      currentPage: Number(page),
      perPage: Number(limit),
      data: result
    });
  } catch (error) {
    next(error);
  }
};

const updateThemeByYear = async (req, res, next) => {
  try {
    const { id } = req.params
    const {academic_year_id, created_at} = req.body

    const result = await themeByYearService.updateThemeByYear(id, {
      academic_year_id,
      created_at
    })

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Không tìm thấy bản ghi để cập nhật' })
    }

    res.status(200).json({ message: 'Cập nhật thành công', id })
  } catch (error) {
    next(error)
  }
}

/** TẠO MỚI **/
const createNewThemeByYear = async (req, res, next) => {
  try {
    const { academic_year_id, theme_ids } = req.body

    if (!academic_year_id || !Array.isArray(theme_ids) || theme_ids.length === 0) {
      return res.status(400).json({ message: 'Vui lòng cung cấp academic_year_id và danh sách theme_ids' })
    }

    const result = await themeByYearService.createNewThemeByYear({ academic_year_id, theme_ids })

    res.status(201).json({
      message: `Đã thêm thành công ${result.successCount} đề tài`,
      failedThemes: result.failedThemeIds
    })
  } catch (error) {
    next(error)
  }
}

const deleteThemeByYear = async (req, res) => {
  try {
    const { academic_year_id } = req.params

    // Kiểm tra đầu vào
    if (!academic_year_id || isNaN(academic_year_id)) {
      return res.status(400).json({ message: 'Invalid academic_year_id' })
    }

    const deletedCount = await themeByYearService.deleteThemeByYear(Number(academic_year_id))

    if (deletedCount === 0) {
      return res.status(404).json({ message: 'Không tìm thấy bản ghi nào để xóa' })
    }

    res.status(200).json({ message: `Đã xóa ${deletedCount} bản ghi` })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi máy chủ khi xóa đề tài theo năm' })
  }
}
export const themeByYearController = {
    getThemesByYearWithFilter,
    updateThemeByYear,
    deleteThemeByYear,
    createNewThemeByYear
}