const ApplicationService = require('./application.service');

const ApplicationController = {
  // GET /api/applications/student/:studentId
  getStudentApp: async (req, res) => {
    try {
      const app = await ApplicationService.getStudentApplication(req.params.studentId);
      if (!app) {
        return res.status(200).json({ success: true, data: null, message: 'Chưa có hồ sơ.' });
      }
      return res.status(200).json({ success: true, data: app });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // POST /api/applications
  createApp: async (req, res) => {
    try {
      const newApp = await ApplicationService.createApplication(req.body);
      return res.status(201).json({ success: true, message: 'Khởi tạo hồ sơ Sinh viên 5 Tốt thành công!', data: newApp });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // POST /api/applications/:id/submit
  submitApp: async (req, res) => {
    try {
      const updatedApp = await ApplicationService.submitApplication(req.params.id);
      return res.status(200).json({ success: true, message: 'Nộp hồ sơ xét duyệt thành công!', data: updatedApp });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // GET /api/applications/officer
  getOfficerList: async (req, res) => {
    try {
      const { search, status } = req.query;
      const list = await ApplicationService.getApplicationsForOfficer({ search, status });
      return res.status(200).json({ success: true, data: list });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }
};

module.exports = ApplicationController;