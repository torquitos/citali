const ApiError = require('../utils/apiError');

const roleMiddleware = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      throw ApiError.unauthorized('No autenticado');
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      throw ApiError.forbidden(
        `Acceso denegado. Roles requeridos: ${rolesPermitidos.join(', ')}`
      );
    }

    next();
  };
};

module.exports = roleMiddleware;
