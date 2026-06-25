const DashboardService = require('./dashboard.service');

const DashboardController = {
  // GET /api/dashboard/overview
  getOverview: async (req, res) => {
    try {
      const data = await DashboardService.getOverviewOverview();
      return res.status(200).json({ success: true, data: data });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }
};

module.exports = DashboardController;