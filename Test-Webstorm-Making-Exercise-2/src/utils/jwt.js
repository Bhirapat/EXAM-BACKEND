// src/utils/jwt.js
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES = process.env.JWT_EXPIRES || '30m';

const generateToken = (payload) => {

    const token = jwt.sign(payload, JWT_SECRET, {expiresIn: JWT_EXPIRES});
    return token;
};

const verifyToken = (token) => {
try {
    const decoded = jwt.verify(token, JWT_SECRET);
  return decoded 
} catch (error) {
    throw error;
}
};

module.exports = { generateToken, verifyToken };