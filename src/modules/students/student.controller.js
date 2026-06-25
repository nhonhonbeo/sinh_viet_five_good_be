const StudentService = require('./student.service');

const StudentController = {
  getProfile: async (req, res) => {
    try {
      const { id } = req.params;
      const student = await StudentService.getStudentProfile(id);
      return res.status(200).json({ success: true, data: student });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message }); // [cite: 321]
    }
  },

  updateProfile: async (req, res) => {
    try {
      const student = await StudentService.saveProfile(req.body);
      return res.status(200).json({ success: true, message: 'Cập nhật hồ sơ sinh viên thành công!', data: student });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message }); // [cite: 321]
    }
  }
};

module.exports = StudentController;