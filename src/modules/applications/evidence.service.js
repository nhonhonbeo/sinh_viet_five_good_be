const EvidenceRepository = require('./evidence.repository');
const pool = require('../../config/database');

const EvidenceService = {
  // Lấy chi tiết toàn bộ tiêu chí & minh chứng của hồ sơ
  getDetails: async (applicationId) => {
    if (!applicationId) throw new Error('Thiếu ID hồ sơ.');
    return await EvidenceRepository.getCriteriaWithEvidences(applicationId);
  },

  // Thêm minh chứng
  createEvidence: async (data) => {
    if (!data.criteria_id || !data.evidence_name || !data.evidence_link) {
      throw new Error('Thiếu thông tin minh chứng bắt buộc (Tiêu chí, Tên minh chứng, Link).');
    }

    // Kiểm tra trạng thái hồ sơ trước khi cho phép chỉnh sửa
    const appCheck = await pool.query(`
      SELECT a.status FROM applications a
      JOIN criteria c ON a.id = c.application_id
      WHERE c.id = $1
    `, [data.criteria_id]);

    if (appCheck.rows.length === 0) throw new Error('Tiêu chí không hợp lệ.');
    const appStatus = appCheck.rows[0].status;

    if (appStatus !== 'Đang soạn' && appStatus !== 'Cần bổ sung') {
      throw new Error('Hồ sơ đang trong quá trình xét duyệt hoặc đã đạt, không thể sửa đổi minh chứng.');
    }

    return await EvidenceRepository.addEvidence(data);
  },

  // Xóa minh chứng
  removeEvidence: async (evidenceId, criteriaId) => {
    if (!evidenceId || !criteriaId) throw new Error('Thiếu thông tin định danh minh chứng hoặc tiêu chí.');
    return await EvidenceRepository.deleteEvidence(evidenceId, criteriaId);
  },

  // Cán bộ duyệt hồ sơ và để lại feedback
  reviewApplication: async (applicationId, feedback, status) => {
    if (!applicationId || !feedback || !status) {
      throw new Error('Thiếu thông tin đánh giá (ID hồ sơ, Nhận xét, Trạng thái mới).');
    }

    const validStatuses = ['Đạt', 'Cần bổ sung', 'Không đạt'];
    if (!validStatuses.includes(status)) {
      throw new Error('Trạng thái duyệt mới không hợp lệ.');
    }

    return await EvidenceRepository.addReviewAndUpdateStatus(applicationId, feedback, status);
  },

  // Xem lịch sử nhận xét của hồ sơ
  getReviewHistory: async (applicationId) => {
    return await EvidenceRepository.getReviewsByApplicationId(applicationId);
  }
};

module.exports = EvidenceService;