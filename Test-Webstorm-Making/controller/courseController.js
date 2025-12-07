const courseService = require('../service/courseService');

class CourseController {
  async addCourse(req, res) {
    try {
      const { subjectId, year } = req.body;  // ดึงจาก body
      const course = await courseService.addCourse(subjectId, year);
      
      res.status(201).json({
        success: true,
        message: 'Course created successfully',
        data: course
      });
      // 201 Created
    } catch (error) {
      const statusCode = error.statusCode || 400;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
      // 409 Conflict หรือ 400
    }
  }

  async deleteCourseStudent(req, res) {
    try {
      const { studentId, courseId } = req.params;  // ดึงจาก URL
      await courseService.deleteCourseStudent(studentId, courseId);
      
      res.status(200).json({
        success: true,
        message: 'Course-student record deleted successfully'
      });
    } catch (error) {
      const statusCode = error.statusCode || 400;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
      // 404 Not Found หรือ 400
    }
  }
}

module.exports = new CourseController();