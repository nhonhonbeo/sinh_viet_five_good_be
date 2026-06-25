const StudentRepository = require('./student.repository');

const StudentService = {
  getStudentProfile: async (studentId) => {
    const student = await StudentRepository.findById(studentId);
    if (!student) {
      throw new Error('Sinh viên không tồn tại trên hệ thống.'); // [cite: 323]
    }
    return student;
  },

  saveProfile: async (studentData) => {
    // Validate cơ bản [cite: 68, 320, 322]
    if (!studentData.student_id || !studentData.full_name || !studentData.class_name || !studentData.faculty || !studentData.email) {
      throw new Error('Thiếu thông tin bắt buộc (Mã SV, Họ tên, Lớp, Khoa, Email).');
    }
    return await StudentRepository.upsert(studentData);
  }
};

module.exports = StudentService;