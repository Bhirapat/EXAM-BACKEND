const subjectService = require('../service/subjectService');

class SubjectController {
  async getAllSubjectsWithCourses(req, res) {
    try {
      const result = await subjectService.getAllSubjectsWithCourses(req.query);
      // req.query = ?page=1&limit=10&sortBy=title&sortOrder=asc
      
      res.status(200).json({
        success: true,
        data: result.subjects,
        pagination: {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages
        }
      });
      // Response 200 OK พร้อม data + pagination
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
      // Error response 400
    }
  }

  async getCoursesBySubjectId(req, res) {
    try {
      const { id } = req.params;  // ดึง :id จาก URL
      const courses = await subjectService.getCoursesBySubjectId(id);
      
      res.status(200).json({
        success: true,
        data: courses
      });
    } catch (error) {
      const statusCode = error.message === 'Subject not found' ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
      // Not found = 404, อื่นๆ = 400
    }
  }
}

module.exports = new SubjectController();