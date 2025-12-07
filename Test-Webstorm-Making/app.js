require('dotenv').config();
// โหลด environment variables จาก .env

const express = require('express');
const subjectRoutes = require('./routes/subjectRoutes');
const courseRoutes = require('./routes/courseRoutes');

const app = express();
const STUDENT_ID_SUFFIX = '030';  // เปลี่ยนเป็นรหัสของคุณ

app.use(express.json());
// Middleware แปลง JSON จาก request body

app.use(`/a-${STUDENT_ID_SUFFIX}/api/subjects`, subjectRoutes);
// Mount subject routes ที่ /a-001/api/subjects

app.use(`/a-${STUDENT_ID_SUFFIX}/api/courses`, courseRoutes);
// Mount course routes ที่ /a-001/api/courses

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});
// 404 handler - route ไม่เจอ

module.exports = app;