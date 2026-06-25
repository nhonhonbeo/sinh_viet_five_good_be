const DashboardRepository = require('./dashboard.repository');

const DashboardService = {
  getOverviewOverview: async () => {
    const statusRows = await DashboardRepository.getStatusStatistics();
    const totalStudents = await DashboardRepository.getTotalStudents();

    // Khởi tạo object thống kê với các trạng thái mặc định bằng 0
    const stats = {
      totalApplications: 0,
      totalStudents: totalStudents,
      draft: 0,       // Đang soạn
      submitted: 0,   // Đã gửi
      approved: 0,    // Đạt
      rejected: 0,    // Không đạt
      pending: 0      // Cần bổ sung
    };

    // Duyệt qua kết quả từ database để đổ số liệu vào đúng các biến
    statusRows.forEach(row => {
      const count = parseInt(row.count, 10);
      stats.totalApplications += count;

      switch (row.status) {
        case 'Đang soạn':
          stats.draft = count;
          break;
        case 'Đã gửi':
          stats.submitted = count;
          break;
        case 'Đạt':
          stats.approved = count;
          break;
        case 'Không đạt':
          stats.rejected = count;
          break;
        case 'Cần bổ sung':
          stats.pending = count;
          break;
        default:
          break;
      }
    });

    return stats;
  }
};

module.exports = DashboardService;