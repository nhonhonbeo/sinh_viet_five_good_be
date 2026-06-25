const pool = require('../../config/database');

const EvidenceRepository = {
  // 1. Lấy danh sách 5 tiêu chí kèm theo các minh chứng tương ứng của một hồ sơ
  getCriteriaWithEvidences: async (applicationId) => {
    // Lấy tất cả tiêu chí của hồ sơ
    const criteriaQuery = `SELECT * FROM criteria WHERE application_id = $1 ORDER BY id ASC`;
    const criteriaResult = await pool.query(criteriaQuery, [applicationId]);
    const criteriaList = criteriaResult.rows;

    // Lấy tất cả minh chứng của các tiêu chí thuộc hồ sơ này
    const evidenceQuery = `
      SELECT e.* FROM evidences e
      JOIN criteria c ON e.criteria_id = c.id
      WHERE c.application_id = $1
      ORDER BY e.created_at DESC
    `;
    const evidenceResult = await pool.query(evidenceQuery, [applicationId]);
    const evidenceList = evidenceResult.rows;

    // Gộp minh chứng vào từng tiêu chí tương ứng
    return criteriaList.map(criterion => {
      return {
        ...criterion,
        evidences: evidenceList.filter(e => e.criteria_id === criterion.id)
      };
    });
  },

  // 2. Thêm mới một minh chứng và cập nhật trạng thái tiêu chí (Sử dụng Transaction)
  addEvidence: async (evidenceData) => {
    const { criteria_id, evidence_name, description, evidence_type, evidence_link } = evidenceData;
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      // Chèn minh chứng mới
      const insertQuery = `
        INSERT INTO evidences (criteria_id, evidence_name, description, evidence_type, evidence_link)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
      `;
      const result = await client.query(insertQuery, [criteria_id, evidence_name, description, evidence_type, evidence_link]);
      const newEvidence = result.rows[0];

      // Cập nhật trạng thái tiêu chí thành 'Đã có minh chứng'
      await client.query(
        `UPDATE criteria SET status = 'Đã có minh chứng', updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
        [criteria_id]
      );

      await client.query('COMMIT');
      return newEvidence;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  // 3. Xóa một minh chứng
  deleteEvidence: async (evidenceId, criteriaId) => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Xóa minh chứng
      await client.query('DELETE FROM evidences WHERE id = $1', [evidenceId]);

      // Kiểm tra xem tiêu chí đó còn minh chứng nào khác không
      const checkQuery = 'SELECT COUNT(*) FROM evidences WHERE criteria_id = $1';
      const checkResult = await client.query(checkQuery, [criteriaId]);
      const count = parseInt(checkResult.rows[0].count);

      // Nếu hết sạch minh chứng, cập nhật trạng thái tiêu chí về 'Chưa có minh chứng'
      if (count === 0) {
        await client.query(
          `UPDATE criteria SET status = 'Chưa có minh chứng', updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
          [criteriaId]
        );
      }

      await client.query('COMMIT');
      return true;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  // 4. Cán bộ thêm nhận xét và cập nhật trạng thái hồ sơ cùng lúc (Transaction)
  addReviewAndUpdateStatus: async (applicationId, feedback, newStatus) => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Chèn bản ghi nhận xét mới vào bảng reviews
      const reviewQuery = `
        INSERT INTO reviews (application_id, feedback, status_at_review)
        VALUES ($1, $2, $3)
        RETURNING *;
      `;
      const reviewResult = await client.query(reviewQuery, [applicationId, feedback, newStatus]);

      // Cập nhật trạng thái của hồ sơ xét tuyển trong bảng applications
      await client.query(
        `UPDATE applications SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
        [newStatus, applicationId]
      );

      await client.query('COMMIT');
      return reviewResult.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  // 5. Lấy lịch sử nhận xét của một hồ sơ
  getReviewsByApplicationId: async (applicationId) => {
    const query = 'SELECT * FROM reviews WHERE application_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [applicationId]);
    return result.rows;
  }
};

module.exports = EvidenceRepository;