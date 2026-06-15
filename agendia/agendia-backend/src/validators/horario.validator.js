const Joi = require('joi');

const horarioSchema = Joi.object({
  diaSemana: Joi.number().integer().min(1).max(7).required(),
  horaInicio: Joi.string().regex(/^\d{2}:\d{2}$/).required(),
  horaFin: Joi.string().regex(/^\d{2}:\d{2}$/).required(),
  activo: Joi.boolean().default(true),
});

const bulkHorariosSchema = Joi.object({
  horarios: Joi.array().items(horarioSchema).min(1).required(),
});

module.exports = { horarioSchema, bulkHorariosSchema };
