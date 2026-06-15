const Joi = require('joi');

const createCitaSchema = Joi.object({
  clienteId: Joi.number().integer().positive().required(),
  profesionalId: Joi.number().integer().positive().required(),
  fecha: Joi.string().regex(/^\d{4}-\d{2}-\d{2}$/).required(),
  hora: Joi.string().regex(/^\d{2}:\d{2}$/).required(),
  notas: Joi.string().allow(null, ''),
});

const updateEstadoSchema = Joi.object({
  estado: Joi.string().valid('pendiente', 'confirmada', 'realizada', 'cancelada').required(),
  motivoCancelacion: Joi.string().max(255).when('estado', {
    is: 'cancelada',
    then: Joi.required(),
    otherwise: Joi.allow(null, ''),
  }),
});

module.exports = { createCitaSchema, updateEstadoSchema };
