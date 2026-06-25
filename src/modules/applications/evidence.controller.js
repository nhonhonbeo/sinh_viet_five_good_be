const EvidenceService = require('./evidence.service');

const EvidenceController = {
  // GET /api/applications/:id/details
  getAppDetails: async (req, res) => {
    try {
      const details = await EvidenceService.getDetails(req.params.id);
      return res.status(200).json({ success: true, data: details });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // POST /api/applications/evidences
  addEvidence: async (req, res) => {
    try {
      const evidence = await EvidenceService.createEvidence(req.body);
      return res.status(201).json({ success: true, message: 'Thêm minh chứng thành công!', data: evidence });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // DELETE /api/applications/evidences/:id/criteria/:criteriaId
  deleteEvidence: async (req, res) => {
    try {
      const { id, criteriaId } = req.params;
      await EvidenceService.removeEvidence(id, criteriaId);
      return res.status(200).json({ success: true, message: 'Xóa minh chứng thành công!' });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // POST /api/applications/:id/review
  reviewApp: async (req, res) => {
    try {
      const { feedback, status } = req.body;
      const review = await EvidenceService.reviewApplication(req.params.id, feedback, status);
      return res.status(200).json({ success: true, message: 'Cập nhật trạng thái và nhận xét thành công!', data: review });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  },

  // GET /api/applications/:id/reviews
  getReviews: async (req, res) => {
    try {
      const history = await EvidenceService.getReviewHistory(req.params.id);
      return res.status(200).json({ success: true, data: history });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }
};

module.exports = EvidenceController;