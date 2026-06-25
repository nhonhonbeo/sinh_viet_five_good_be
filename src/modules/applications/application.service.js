const ApplicationRepository = require('./application.repository');

const ApplicationService = {
  // Lấy hồ sơ của sinh viên
  getStudentApplication: async (studentId) => {
    if (!studentId) throw new Error('Thiếu mã sinh viên.');
    return await ApplicationRepository.findByStudentId(studentId);
  },

  // Tạo mới hồ sơ
  createApplication: async (data) => {
    if (!data.student_id || !data.review_level || !data.school_year) {
      throw new Error('Thiếu thông tin bắt buộc để tạo hồ sơ.');
    }
    
    // Kiểm tra xem sinh viên đã có hồ sơ chưa
    const existingApp = await ApplicationRepository.findByStudentId(data.student_id);
    if (existingApp) {
      throw new Error('Sinh viên này đã khởi tạo hồ sơ trên hệ thống.');
    }

    return await ApplicationRepository.create(data);
  },

  // Sinh viên thực hiện gửi hồ sơ đi xét duyệt
  submitApplication: async (id) => {
    const app = await pool.query('SELECT status FROM applications WHERE id = $1', [id]);
    if (app.rows.length === 0) throw new Error('Hồ sơ không tồn tại.');
    
    const currentStatus = app.rows[0].status;
    if (currentStatus !== 'Đang soạn' && currentStatus !== 'Cần bổ sung') {
      throw new Error('Chỉ hồ sơ ở trạng thái "Đang soạn" hoặc "Cần bổ sung" mới được gửi.');
    }

    return await ApplicationRepository.updateStatus(id, 'Đã gửi');
  },

  // Cán bộ lấy toàn bộ hồ sơ
  getApplicationsForOfficer: async (filters) => {
    const { search, status } = filters;
    return await ApplicationRepository.findAllForOfficer(search, status);
  }
};

module.exports = ApplicationService;