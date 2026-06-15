const success = (res, data = null, message = 'Operación exitosa', statusCode = 200, pagination = null) => {
  const response = { ok: true, message, data };
  if (pagination) response.pagination = pagination;
  return res.status(statusCode).json(response);
};

const error = (res, message = 'Error interno del servidor', statusCode = 500, errors = null) => {
  const response = { ok: false, message };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};

module.exports = { success, error };
