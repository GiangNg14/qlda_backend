const { fieldService } = require("~/services/v2/fieldService")
import { StatusCodes } from "http-status-codes"

/** TÌM KIẾM **/
const getAllFields = async (req, res, next) => {
  try {
    const fields = await fieldService.getAllFields()
    res.status(StatusCodes.OK).json(fields)
  } catch (error) {next(error)}
}
//Tìm theo mã ngành
const getFieldById = async (req, res, next) => {
  const { id } = req.params
  const field = await fieldService.getFieldById(id, req.body)
  res.status(200).json(field)
}
//Tìm theo tên
const searchFieldsByName = async (req, res, next) => {
  try {
    const name = req.query.name || ''
    const fields = await fieldService.searchFieldsByName(name)
    res.status(StatusCodes.OK).json(fields)
  } catch (error) {
    next(error)
  }
}
const updateFieldById = async (req, res, next) => {
  const { id } = req.params
 
  const updatedField = await fieldService.updateFieldById(id, req.body)
  res.status(200).json(updatedField)
}

/** TẠO MỚI **/
const createNewField = async (req, res, next) => {
    try {
        //Điều hướng service
        const result = await fieldService.createNewField(req.body)
        //Có kết quả thì trả về phía client
        res.status(StatusCodes.CREATED).json(result)
    } catch (error) { next(error) }
}
export const fieldController = {
    getAllFields,
    getFieldById,
    searchFieldsByName,
    updateFieldById,
    createNewField
}