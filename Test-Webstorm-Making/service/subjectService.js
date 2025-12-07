const subjectRepository = require('../repository/subjectRepository');

class SubjectService {
  async getAllSubjectsWithCourses(queryParams) {
    // ดึงค่าจาก query parameters + set default
    const page = parseInt(queryParams.page) || 1;
    const limit = parseInt(queryParams.limit) || 10;
    const sortBy = queryParams.sortBy || 'id';
    const sortOrder = queryParams.sortOrder || 'asc';

    // Validate sortBy
    const validSortFields = ['id', 'subjectCode', 'title', 'credit'];
    if (!validSortFields.includes(sortBy)) {
      throw new Error('Invalid sort field');
    }

    // Validate sortOrder
    if (!['asc', 'desc'].includes(sortOrder)) {
      throw new Error('Invalid sort order');
    }

    // เรียก repository
    const result = await subjectRepository.getAllSubjectsWithCourses(
      page,
      limit,
      sortBy,
      sortOrder
    );

    return result;
  }

  async getCoursesBySubjectId(subjectId) {
    const subject = await subjectRepository.getCoursesBySubjectId(subjectId);
    
    if (!subject) {
      throw new Error('Subject not found');
      // ถ้าไม่เจอ throw error
    }

    return subject.courses;  // Return เฉพาะ courses
  }
}

module.exports = new SubjectService();