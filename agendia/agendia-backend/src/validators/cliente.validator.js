const Joi = require('joi');

const createClienteSchema = Joi.object({
  nombre: Joi.string().min(2).max(150).required().messages({
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  email: Joi.string().email().allow(null, '').messages({
    'string.email': 'El email no tiene un formato válido',
  }),
  telefono: Joi.string().min(7).max(20).required().messages({
    'string.min': 'El teléfono debe tener al menos 7 caracteres',
    'any.required': 'El teléfono es obligatorio',
  }),
  direccion: Joi.string().max(255).allow(null, ''),
  nota: Joi.string().allow(null, ''),
});

const updateClienteSchema = Joi.object({
  nombre: Joi.string().min(2).max(150),
  email: Joi.string().email().allow(null, ''),
  telefono: Joi.string().min(7).max(20),
  direccion: Joi.string().max(255).allow(null, ''),
  nota: Joi.string().allow(null, ''),
}).min(1);

module.exports = { createClienteSchema, updateClienteSchema };
