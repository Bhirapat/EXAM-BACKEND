// src/services/auth.service.js
const argon2 = require('argon2');
const userRepository = require('../Repository/user.repository');
const { generateToken } = require('../utils/jwt');

class AuthService {
    async register(data) {
        // 1. เช็คว่า email ซ้ำหรือไม่
        const existingEmail = await userRepository.findByEmail(data.email);
        if (existingEmail) {
            const error = new Error('Email already exists');
            error.status = 409;
            throw error;
        }
        
        // 2. เช็คว่า username ซ้ำหรือไม่
        const existingUsername = await userRepository.findByUsername(data.username);
        if (existingUsername) {
            const error = new Error('Username already exists');
            error.status = 409;
            throw error;
        }
        
        // 3. Hash password
        const hashedPassword = await argon2.hash(data.password);
        
        // 4. สร้าง user
        const user = await userRepository.createUser({
            email: data.email,
            username: data.username,
            password: hashedPassword,
            active: false
        });
        
        // 5. ลบ password ก่อน return
        delete user.password;
        return user;
    }
    
    async login(email, password) {
        // 1. หา user จาก email
        const user = await userRepository.findByEmail(email);
        if (!user) {
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }
        
        // 2. ตรวจสอบ password
        const isPasswordValid = await argon2.verify(user.password, password);
        if (!isPasswordValid) {
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }
        
        // 3. ตรวจสอบว่า active หรือยัง
        if (!user.active) {
            const error = new Error('Account is not activated');
            error.status = 401;
            throw error;
        }
        
        // 4. สร้าง JWT token
        const token = generateToken({
            id: user.id,
            email: user.email,
            role: user.role
        });
        
        // 5. ลบ password ก่อน return
        delete user.password;
        
        return { token, user };
    }
}

module.exports = new AuthService();