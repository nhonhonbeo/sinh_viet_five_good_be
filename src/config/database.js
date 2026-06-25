const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Kiểm tra kết nối khi khởi động [cite: 326]
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Lỗi kết nối database: ', err.stack);
  }
  console.log('Kết nối PostgreSQL thành công!');
  release();
});

module.exports = pool;