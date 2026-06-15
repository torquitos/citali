const Joi = require('joi');

const createUsuarioSchema = Joi.object({
  nombre: Joi.string().min(3).max(150).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  rol: Joi.string().valid('admin', 'profesional', 'recepcionista').required(),
});

const updateUsuarioSchema = Joi.object({
  nombre: Joi.string().min(3).max(150),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  rol: Joi.string().valid('admin', 'profesional', 'recepcionista'),
  activo: Joi.boolean(),
}).min(1);

module.exports = { createUsuarioSchema, updateUsuarioSchema };
