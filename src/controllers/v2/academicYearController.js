import { academicYearService } from "~/services/v2/academicYearService"
import { StatusCodes } from "http-status-codes"
import ApiError from "~/utils/ApiError"

/** TÌM KIẾM **/
const getAllAcdemicYears = async (req, res, next) => {
  try {
    const years = await academicYearService.getAllAcdemicYears()
    res.status(StatusCodes.OK).json(years)
  } catch (error) {next(error)}
}

//Tìm theo tên
const searchAcaYearsByName = async (req, res, next) => {
  try {
    const name = req.query.name || ''
    const years = await academicYearService.searchAcaYearsByName(name)
    res.status(StatusCodes.OK).json(years)
  } catch (error) {
    next(error)
  }
}
const updateAcaYearByName = async (req, res, next) => {
  try {
    const { name } = req.params
    console.log('test',name)
    if (!name) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'Name parameter is required')
    }

    const updatedAcaYear = await academicYearService.updateAcaYearByName(name, req.body)

    res.status(StatusCodes.OK).json(updatedAcaYear)
  } catch (error) {
    next(error)
  }
}

/** TẠO MỚI **/
const createNewAcaYear = async (req, res, next) => {
    try {
        //Điều hướng service
        const result = await academicYearService.createNewAcaYear(req.body)
        //Có kết quả thì trả về phía client
        res.status(StatusCodes.CREATED).json(result)
    } catch (error) { next(error) }
}

/** XÓA */
const deleteAcademicYearByName = async (req, res, next) => {
  try {
    const { name } = req.params
    if (!name || name.trim() === '') {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'Name parameter is required.')
    }
    const result = await academicYearService.deleteAcademicYearByName(name)
    if (result.affectedRows === 0) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Academic year not found.')
    }
    res.status(StatusCodes.OK).json({ message: 'Academic year deleted successfully.' })
  } catch (error) {
    next(error)
  }
}
export const academicYearController = {
    getAllAcdemicYears,
    searchAcaYearsByName,
    updateAcaYearByName,
    createNewAcaYear,
    deleteAcademicYearByName
}