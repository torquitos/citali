const { HorarioProfesional, Profesional } = require('../models');
const ApiError = require('../utils/apiError');
const sequelize = require('../config/database');

const listar = async (profesionalId) => {
  const profesional = await Profesional.findByPk(profesionalId);
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }
  const horarios = await HorarioProfesional.findAll({
    where: { profesionalId },
    order: [['diaSemana', 'ASC'], ['horaInicio', 'ASC']],
  });
  return horarios;
};

const actualizar = async (profesionalId, horarios) => {
  const profesional = await Profesional.findByPk(profesionalId);
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }

  const transaction = await sequelize.transaction();
  try {
    await HorarioProfesional.destroy({
      where: { profesionalId },
      transaction,
    });

    const nuevosHorarios = horarios.map((h) => ({
      profesionalId,
      diaSemana: h.diaSemana,
      horaInicio: h.horaInicio,
      horaFin: h.horaFin,
      activo: h.activo !== undefined ? h.activo : true,
    }));

    const creados = await HorarioProfesional.bulkCreate(nuevosHorarios, { transaction });
    await transaction.commit();
    return creados;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = { listar, actualizar };
