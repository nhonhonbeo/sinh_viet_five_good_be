const express = require('express');
const cors = require('cors'); // Nhớ chạy "npm install cors" để Frontend gọi được API nhé
require('dotenv').config();

const studentRoutes = require('./modules/students/student.routes');
const applicationRoutes = require('./modules/applications/application.routes');
const evidenceRoutes = require('./modules/applications/evidence.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Đọc body JSON [cite: 305]

// Đăng ký Module Routes
app.use('/api/students', studentRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/applications', evidenceRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Route kiểm tra server
app.get('/', (req, res) => {
  res.send('Student 5 Good Mini Evaluation API đang chạy...');
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại port: ${PORT}`);
});