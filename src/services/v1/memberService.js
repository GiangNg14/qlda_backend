import { memberModel } from "~/models/v1/memberModel"


const getAllMembers = async () => {
  try {
    const members = await memberModel.getAllMembers()
    return members
  } catch (error) {throw new Error(error)}
}
//Tìm theo ID
const getMemById = async (user_id) => {
  return await memberModel.findMemberById(user_id)
}

//TÌm kiếm theo số điện thoại
const searchMemsByPhone = async (phone) => {
  try {
    return await memberModel.findMemsByPhoneNumber(phone)
  } catch (error) {
    throw new Error(error.message)
  }
}

//TÌm kiếm theo mail
const searchMemsByEmail = async (email) => {
  try {
    return await memberModel.findMemsByEmail(email)
  } catch (error) {
    throw new Error(error.message)
  }
}
//TÌm kiếm theo địa chỉ
const searchMemsByAddress = async (address) => {
  try {
    return await memberModel.findMemsByAddress(address)
  } catch (error) {
    throw new Error(error.message)
  }
}
//TÌm kiếm theo giới tính
const searchMemsByGender = async (gender) => {
  try {
    return await memberModel.findMemsByGender(gender)
  } catch (error) {
    throw new Error(error.message)
  }
}
//TÌm kiếm theo ngầy sinh
const searchMemsByDOB = async (date_of_birth) => {
  try {
    return await memberModel.findMemsByDOB(date_of_birth)
  } catch (error) {
    throw new Error(error.message)
  }
}

//Cập nhật member
const updateMemberById = async (user_id, data) => {
  return await memberModel.updateMemberById(user_id, data)
}
export const memberService = {
    getAllMembers,
    searchMemsByPhone,
    searchMemsByEmail,
    searchMemsByGender,
    searchMemsByAddress,
    searchMemsByDOB,
    getMemById,
    updateMemberById
}