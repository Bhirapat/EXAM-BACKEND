const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
// เชื่อมต่อ database ผ่าน Prisma

class SubjectRepository {
  async getAllSubjectsWithCourses(page, limit, sortBy, sortOrder) {
    const skip = (page - 1) * limit;
    // คำนวณว่าต้องข้ามกี่แถว
    
    const subjects = await prisma.subject.findMany({
      skip: skip,           // ข้ามไปกี่แถว
      take: limit,          // เอากี่แถว
      orderBy: {
        [sortBy]: sortOrder  // เรียงตามอะไร
      },
      include: {
        courses: {
          orderBy: { year: 'desc' }  // ดึง courses มาด้วย เรียงตามปี
        }
      }
    });
    // Query subjects หลายแถว พร้อม pagination + sorting + include courses

    const total = await prisma.subject.count();
    // นับจำนวนทั้งหมด
    
    return {
      subjects,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
    // Return ข้อมูล + info สำหรับ pagination
  }

  async getCoursesBySubjectId(subjectId) {
    const subject = await prisma.subject.findUnique({
      where: { id: parseInt(subjectId) },
      include: {
        courses: {
          orderBy: { year: 'desc' }
        }
      }
    });
    // หา subject 1 รายการตาม id พร้อม courses
    
    return subject;
  }
}

module.exports = new SubjectRepository();
// Export instance เดียว