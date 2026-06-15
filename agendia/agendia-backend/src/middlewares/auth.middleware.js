const { verificarToken } = require('../utils/jwt');
const ApiError = require('../utils/apiError');

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Token no proporcionado');
  }

  const token = header.split(' ')[1];

  try {
    const payload = verificarToken(token);
    req.usuario = payload;
    next();
  } catch (error) {
    throw ApiError.unauthorized('Token inválido o expirado');
  }
};

module.exports = authMiddleware;
