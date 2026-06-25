const express = require('express');
const router = express.Router();
const StudentController = require('./student.controller');

// API lấy thông tin chi tiết sinh viên theo ID: GET /api/students/:id
router.get('/:id', StudentController.getProfile);

// API tạo hoặc cập nhật profile sinh viên: POST /api/students
router.post('/', StudentController.updateProfile);

module.exports = router;