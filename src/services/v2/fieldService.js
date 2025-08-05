import { fieldModel } from "~/models/v2/fieldModel"
import ApiError from "~/utils/ApiError"
import { StatusCodes } from "http-status-codes"
/**TÌM KIẾM */
const getAllFields = async () => {
  try {
    const fields = await fieldModel.getAllFields()
    return fields
  } catch (error) { throw new Error(error) }
}
const searchFieldsByName = async (name) => {
  return await fieldModel.findFieldsByName(name)
}
const getFieldById = async (id, data) => {
  return await fieldModel.findFieldById(id, data)
}
const updateFieldById = async (id, data) => {
  return await fieldModel.updateFieldById(id, data)
}

/**TẠO MỚI */
const createNewField = async (data) => {
  const existed = await fieldModel.checkFieldNameExists(data.name)
  console.log('test',data.name)
  if (existed) {
    throw new ApiError(StatusCodes.CONFLICT, 'Field name already exists')
  }
  const newField = await fieldModel.createNewField({
    name: data.name,
  })
  return { field: newField }
}
export const fieldService = {
    getAllFields,
    searchFieldsByName,
    getFieldById,
    updateFieldById,
    createNewField
}