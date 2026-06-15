const Joi = require('joi');

const createProfesionalSchema = Joi.object({
  nombre: Joi.string().min(3).max(150).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  telefono: Joi.string().max(20).allow(null, ''),
  direccion: Joi.string().max(255).allow(null, ''),
  especialidadIds: Joi.array().items(Joi.number().integer().positive()),
});

const updateProfesionalSchema = Joi.object({
  telefono: Joi.string().max(20).allow(null, ''),
  direccion: Joi.string().max(255).allow(null, ''),
  activo: Joi.boolean(),
  especialidadIds: Joi.array().items(Joi.number().integer().positive()),
}).min(1);

module.exports = { createProfesionalSchema, updateProfesionalSchema };
