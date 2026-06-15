const ApiError = require('../utils/apiError');

const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errores = error.details.map((detalle) => ({
        campo: detalle.path.join('.'),
        mensaje: detalle.message,
      }));

      throw ApiError.badRequest('Error de validación', errores);
    }

    req.body = value;
    next();
  };
};

module.exports = validate;
