const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class CourseRepository {
  async addCourse(subjectId, year) {
    // ตรวจสอบว่ามีวิชานี้เปิดในปีนี้แล้วหรือยัง
    const existingCourse = await prisma.course.findFirst({
      where: {
        subjectId: parseInt(subjectId),
        year: parseInt(year)
      }
    });

    if (existingCourse) {
      return { error: 'Course already exists for this subject in the specified year', exists: true };
      // ถ้ามีแล้ว บอกว่าซ้ำ
    }

    // ถ้ายังไม่มี สร้างใหม่
    const newCourse = await prisma.course.create({
      data: {
        subjectId: parseInt(subjectId),
        year: parseInt(year)
      },
      include: {
        subject: true  // ดึงข้อมูล subject มาด้วย
      }
    });

    return { course: newCourse, exists: false };
  }

  async deleteCourseStudent(studentId, courseId) {
    const deleted = await prisma.courseStudent.delete({
      where: {
        courseId_studentId: {  // Composite key (2 columns เป็น primary key)
          courseId: parseInt(courseId),
          studentId: parseInt(studentId)
        }
      }
    });
    // ลบ course-student record
    
    return deleted;
  }

  async findCourseStudent(studentId, courseId) {
    const courseStudent = await prisma.courseStudent.findUnique({
      where: {
        courseId_studentId: {
          courseId: parseInt(courseId),
          studentId: parseInt(studentId)
        }
      }
    });
    // หา course-student record (ใช้ตรวจสอบว่ามีหรือไม่)
    
    return courseStudent;
  }
}

module.exports = new CourseRepository();