const pool = require('../../config/database');

const ApplicationRepository = {
  // Tìm hồ sơ hiện tại của một sinh viên
  findByStudentId: async (studentId) => {
    const query = `
      SELECT a.*, s.full_name, s.class_name, s.faculty, s.email, s.phone
      FROM applications a
      JOIN students s ON a.student_id = s.student_id
      WHERE a.student_id = $1
      ORDER BY a.created_at DESC LIMIT 1;
    `;
    const result = await pool.query(query, [studentId]);
    return result.rows[0];
  },

  // Tạo mới hồ sơ VÀ tự động chèn 5 tiêu chí bắt buộc (Sử dụng Transaction)
  create: async (applicationData) => {
    const { student_id, review_level, school_year } = applicationData;
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      // 1. Chèn vào bảng applications
      const appQuery = `
        INSERT INTO applications (student_id, review_level, school_year, status)
        VALUES ($1, $2, $3, 'Đang soạn')
        RETURNING *;
      `;
      const appResult = await client.query(appQuery, [student_id, review_level, school_year]);
      const newApp = appResult.rows[0];

      // 2. Tự động chèn 5 tiêu chí cố định liên kết với hồ sơ vừa tạo
      const defaultCriteria = ['Đạo đức tốt', 'Học tập tốt', 'Thể lực tốt', 'Tình nguyện tốt', 'Hội nhập tốt'];
      const criteriaQuery = `
        INSERT INTO criteria (application_id, criteria_name, status)
        VALUES ($1, $2, 'Chưa có minh chứng');
      `;

      for (const name of defaultCriteria) {
        await client.query(criteriaQuery, [newApp.id, name]);
      }

      await client.query('COMMIT');
      return newApp;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  // Cập nhật trạng thái hồ sơ (Ví dụ: từ Đang soạn -> Đã gửi, hoặc Cán bộ duyệt)
  updateStatus: async (id, status) => {
    const query = `
      UPDATE applications 
      SET status = $1, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $2 
      RETURNING *;
    `;
    const result = await pool.query(query, [status, id]);
    return result.rows[0];
  },

  // Lấy danh sách toàn bộ hồ sơ dành cho Cán bộ (Có bộ lọc trạng thái và tìm kiếm)
  findAllForOfficer: async (search, status) => {
    let query = `
      SELECT a.id, a.student_id, a.review_level, a.school_year, a.status, a.updated_at,
             s.full_name, s.class_name, s.faculty
      FROM applications a
      JOIN students s ON a.student_id = s.student_id
      WHERE 1=1
    `;
    const values = [];
    let paramIndex = 1;

    if (status) {
      query += ` AND a.status = $${paramIndex}`;
      values.push(status);
      paramIndex++;
    }

    if (search) {
      query += ` AND (s.full_name ILIKE $${paramIndex} OR a.student_id ILIKE $${paramIndex})`;
      values.push(`%${search}%`);
      paramIndex++;
    }

    query += ` ORDER BY a.updated_at DESC`;
    
    const result = await pool.query(query, values);
    return result.rows;
  }
};

module.exports = ApplicationRepository;