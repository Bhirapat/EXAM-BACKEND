const express = require('express');
const router = express.Router();
const subjectController = require('../controller/subjectController');

// GET /a-001/api/subjects?page=1&limit=10
router.get('/', subjectController.getAllSubjectsWithCourses);

// GET /a-001/api/subjects/1/courses
router.get('/:id/courses', subjectController.getCoursesBySubjectId);

module.exports = router;