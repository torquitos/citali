class ApiError extends Error {
  constructor(message, statusCode, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
  }

  static badRequest(message = 'Solicitud inválida', errors = null) {
    return new ApiError(message, 400, errors);
  }

  static unauthorized(message = 'No autorizado') {
    return new ApiError(message, 401);
  }

  static forbidden(message = 'No tienes permisos') {
    return new ApiError(message, 403);
  }

  static notFound(message = 'Recurso no encontrado') {
    return new ApiError(message, 404);
  }

  static conflict(message = 'Conflicto') {
    return new ApiError(message, 409);
  }

  static internal(message = 'Error interno del servidor') {
    return new ApiError(message, 500);
  }
}

module.exports = ApiError;
