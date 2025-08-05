import { memberService } from "~/services/v1/memberService"
import { StatusCodes } from "http-status-codes"

//Lấy tất cả members
const getAllMembers = async (req, res, next) => {
    try {
        const users = await memberService.getAllMembers()
        res.status(StatusCodes.OK).json(users)
    } catch (error) { next(error) }
}
//Lấy theo ID
const getMemById = async (req, res, next) => {
  try {
    const { id } = req.params
    const member = await memberService.getMemById(id)
    if (!member) {
      return res.status(StatusCodes.NOT_FOUND).json({ message: 'Member not found.' })
    }
    res.status(StatusCodes.OK).json(member)
  } catch (error) {
    next(error)
  }
}


//Tìm theo số điện thoại
const searchMemsByPhone = async (req, res, next) => {
  try {
    const phone = req.query.phone
    if (!phone) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Phone number query is required.' })
    }
    console.log(phone)
    const results = await memberService.searchMemsByPhone(phone)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}

//Tìm theo email
const searchMemsByEmail = async (req, res, next) => {
  try {
    const email = req.query.email
    if (!email) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Email query is required.' })
    }
    console.log(email)
    const results = await memberService.searchMemsByEmail(email)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}
//Tìm theo địa chỉ
const searchMemsByAddress = async (req, res, next) => {
  try {
    const address = req.query.address
    if (!address) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Address query is required.' })
    }
    console.log(address)
    const results = await memberService.searchMemsByAddress(address)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}
//Tìm theo giới tính
const searchMemsByGender = async (req, res, next) => {
  try {
    const gender = req.query.gender
    if (!gender) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Gender query is required.' })
    }
    console.log(gender)
    const results = await memberService.searchMemsByGender(gender)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}

//Tìm theo giới tính
const searchMemsByDOB = async (req, res, next) => {
  try {
    const date_of_birth = req.query.date_of_birth
    if (!date_of_birth) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Date of birth query is required.' })
    }
    console.log(date_of_birth)
    const results = await memberService.searchMemsByDOB(date_of_birth)
    res.status(StatusCodes.OK).json(results)
  } catch (error) {
    next(error)
  }
}

//Cập nhật member
const updateMemberById = async (req, res, next) => {
  try {
    const { id } = req.params
    const updated = await memberService.updateMemberById(id, req.body)
    res.status(StatusCodes.OK).json(updated)
  } catch (error) {
    next(error)
  }
}
export const memberController = {
    getAllMembers,
    searchMemsByPhone,
    searchMemsByEmail,
    searchMemsByAddress,
    searchMemsByGender,
    searchMemsByDOB,
    getMemById,
    updateMemberById
}