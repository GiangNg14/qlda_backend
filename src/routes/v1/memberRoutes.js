import express from 'express';
const Router = express.Router();

const { memberController } = require("~/controllers/v1/memberController");

//Lấy tất cả members
Router.get('/',memberController.getAllMembers)
//Lấy members theo ID
Router.route('/:id')
.get(memberController.getMemById)
.put(memberController.updateMemberById)


//Lấy members theo sđt
Router.get('/search_phonenum', memberController.searchMemsByPhone)
//Lấy members theo email
Router.get('/search_email', memberController.searchMemsByEmail)
//Lấy members theo đại chỉ
Router.get('/search_address', memberController.searchMemsByAddress)
//Lấy members theo giới tính
Router.get('/search_gender', memberController.searchMemsByGender)
//Lấy members theo ngày sinh
Router.get('/search_dob', memberController.searchMemsByDOB)

export const memberRoutes = Router