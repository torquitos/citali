const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');

const generarToken = (payload) => {
  return jwt.sign(payload, authConfig.jwtSecret, {
    expiresIn: authConfig.jwtExpiresIn,
  });
};

const verificarToken = (token) => {
  return jwt.verify(token, authConfig.jwtSecret);
};

module.exports = { generarToken, verificarToken };
