require('dotenv').config();
require('express-async-errors');

const express = require('express');
const { PrismaClient } = require('@prisma/client');

// Import routes
const authRoutes = require('./routes/auth.routes');
// const bookRoutes = require('./routes/book.routes');
// const borrowingRoutes = require('./routes/borrowing.routes');

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Library API is running' });
});

// Routes
app.use('/api/auth', authRoutes);
// app.use('/api/books', bookRoutes);
// app.use('/api/borrowings', borrowingRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'NOT_FOUND',
    status: 404,
    message: 'Route not found',
    timestamp: new Date().toISOString()
  });
});

// Global Error Handler (ต้อยู่ท้ายสุด!)
app.use((err, req, res, next) => {
  console.error(err);
  
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(status).json({
    error: err.name || 'ERROR',
    status: status,
    message: message,
    timestamp: new Date().toISOString()
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;