const express = require('express');
const router = express.Router();
const EvidenceController = require('./evidence.controller');

// Lấy toàn bộ tiêu chí & minh chứng của hồ sơ
router.get('/:id/details', EvidenceController.getAppDetails);

// Thêm minh chứng vào tiêu chí
router.post('/evidences', EvidenceController.addEvidence);

// Xóa một minh chứng
router.delete('/evidences/:id/criteria/:criteriaId', EvidenceController.deleteEvidence);

// Cán bộ nhận xét và duyệt trạng thái hồ sơ
router.post('/:id/review', EvidenceController.reviewApp);

// Xem lịch sử nhận xét của hồ sơ
router.get('/:id/reviews', EvidenceController.getReviews);

module.exports = router;