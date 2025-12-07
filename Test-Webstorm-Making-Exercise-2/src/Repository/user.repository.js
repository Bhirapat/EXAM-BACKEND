// src/repositories/user.repository.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class UserRepository {
    async createUser(data) {
        return await prisma.user.create({
            data: data
        });
    }
    
    async findByEmail(email) {
        return await prisma.user.findUnique({
            where: { email: email }
        });
    }
    
    async findByUsername(username) {
        return await prisma.user.findUnique({
            where: { username: username }
        });
    }
    
    async findById(id) {
        return await prisma.user.findUnique({
            where: { id: id }
        });
    }
}

module.exports = new UserRepository();