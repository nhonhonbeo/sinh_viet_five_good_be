const pool = require('../../config/database');

const DashboardRepository = {
  // Lấy số lượng hồ sơ phân loại theo từng trạng thái
  getStatusStatistics: async () => {
    const query = `
      SELECT status, COUNT(*) as count 
      FROM applications 
      GROUP BY status;
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  // Lấy tổng số lượng sinh viên đã tham gia hệ thống
  getTotalStudents: async () => {
    const query = `SELECT COUNT(*) as count FROM students;`;
    const result = await pool.query(query);
    return parseInt(result.rows[0].count, 10);
  }
};

module.exports = DashboardRepository;