const courseRepository = require('../repository/courseRepository');

class CourseService {
  async addCourse(subjectId, year) {
    // Validate input
    if (!subjectId || !year) {
      throw new Error('Subject ID and year are required');
    }

    // Validate year
    const currentYear = new Date().getFullYear();
    if (year < 2000 || year > currentYear + 1) {
      throw new Error('Invalid year');
    }

    // เรียก repository สร้าง course
    const result = await courseRepository.addCourse(subjectId, year);

    if (result.exists) {
      // ถ้าซ้ำ throw error พร้อม status code 409
      const error = new Error(result.error);
      error.statusCode = 409; // Conflict
      throw error;
    }

    return result.course;
  }

  async deleteCourseStudent(studentId, courseId) {
    // Validate input
    if (!studentId || !courseId) {
      throw new Error('Student ID and course ID are required');
    }

    // ตรวจสอบว่ามี record หรือไม่
    const exists = await courseRepository.findCourseStudent(studentId, courseId);
    if (!exists) {
      const error = new Error('Course-student record not found');
      error.statusCode = 404;  // Not Found
      throw error;
    }

    // ลบ record
    const deleted = await courseRepository.deleteCourseStudent(studentId, courseId);
    return deleted;
  }
}

module.exports = new CourseService();