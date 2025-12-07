const express = require('express');
const router = express.Router();
const courseController = require('../controller/courseController');

// POST /a-001/api/courses
router.post('/', courseController.addCourse);

// DELETE /a-001/api/courses/students/101/courses/1
router.delete('/students/:studentId/courses/:courseId', courseController.deleteCourseStudent);

module.exports = router;