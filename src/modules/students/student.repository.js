const pool = require('../../config/database');

const StudentRepository = {
  // Tìm kiếm sinh viên theo ID [cite: 323]
  findById: async (id) => {
    const query = 'SELECT * FROM students WHERE student_id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  },

  // Tạo mới hoặc cập nhật thông tin sinh viên [cite: 313]
  upsert: async (studentData) => {
    const { student_id, full_name, class_name, faculty, email, phone } = studentData;
    const query = `
      INSERT INTO students (student_id, full_name, class_name, faculty, email, phone)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (student_id) 
      DO UPDATE SET 
        full_name = EXCLUDED.full_name,
        class_name = EXCLUDED.class_name,
        faculty = EXCLUDED.faculty,
        email = EXCLUDED.email,
        phone = EXCLUDED.phone
      RETURNING *;
    `;
    const values = [student_id, full_name, class_name, faculty, email, phone];
    const result = await pool.query(query, values);
    return result.rows[0];
  }
};

module.exports = StudentRepository;