// src/controllers/auth.controller.js
const authService = require('../Service/auth.service');
const { registerSchema, loginSchema } = require('../validations/auth.validation');

class AuthController {
    async register(req, res) {
        // 1. Validate request body
        const { error, value } = registerSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                error: 'VALIDATION_ERROR',
                status: 400,
                message: error.details[0].message,
                timestamp: new Date().toISOString()
            });
        }
        
        // 2. เรียก service
        const user = await authService.register(value);
        
        // 3. ส่ง response
        res.status(201).json({
            message: 'User registered successfully',
            user: user
        });
    }
    
    async login(req, res) {
        // 1. Validate request body
        const { error, value } = loginSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                error: 'VALIDATION_ERROR',
                status: 400,
                message: error.details[0].message,
                timestamp: new Date().toISOString()
            });
        }
        
        // 2. เรียก service
        const { token, user } = await authService.login(value.email, value.password);
        
        // 3. ส่ง response
        res.status(200).json({
            message: 'Login successful',
            access_token: token,
            user: user
        });
    }
}

module.exports = new AuthController();