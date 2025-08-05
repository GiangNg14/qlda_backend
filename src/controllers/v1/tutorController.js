import { tutorService } from "~/services/v1/tutorService"
//Lấy gv theo ID
const getTutorById = async (req, res, next) => {
  const { id } = req.params
  const tutor = await tutorService.getTutorById(id, req.body)
  res.status(200).json(tutor)
}
//Cập nhật giảng viên
const updateTutorById = async (req, res, next) => {
  const { id } = req.params
 
  const updatedTutor = await tutorService.updateTutorById(id, req.body)
  res.status(200).json(updatedTutor)
}

export const tutorController = {
getTutorById,
updateTutorById
}