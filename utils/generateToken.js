const jwt = require('jsonwebtoken');

/**
 * Generate JWT token
 * @param {string} id - User ID
 * @returns {string} JWT token
 */
const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || '0b83ee915d98e0cd7076917a9003a7a1f8e2d4c6b9a7e5f3d1c9b7a5e3f1d9c7b5a3e1f';
  
  return jwt.sign({ id }, secret, {
    expiresIn: '7d'
  });
};

module.exports = generateToken;
