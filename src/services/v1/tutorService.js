import { tutorModel } from "~/models/v1/tutorModel"
//Lấy theo ID
const getTutorById = async (id, data) => {
  return await tutorModel.findTutorById(id, data)
}
const updateTutorById = async (id, data) => {
  return await tutorModel.updateTutorById(id, data)
}

export const tutorService = {
getTutorById,
updateTutorById
}