const { Cita, Cliente, Profesional, Usuario } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

const citasPorFecha = async ({ desde, hasta, profesionalId } = {}) => {
  const where = {};
  if (desde && hasta) {
    where.fechaHoraInicio = { [Op.between]: [new Date(desde), new Date(hasta)] };
  } else if (desde) {
    where.fechaHoraInicio = { [Op.gte]: new Date(desde) };
  } else if (hasta) {
    where.fechaHoraInicio = { [Op.lte]: new Date(hasta) };
  }
  if (profesionalId) where.profesionalId = profesionalId;

  const citas = await Cita.findAll({
    where,
    attributes: [
      [sequelize.fn('DATE', sequelize.col('fecha_hora_inicio')), 'fecha'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'total'],
    ],
    group: [sequelize.fn('DATE', sequelize.col('fecha_hora_inicio'))],
    order: [[sequelize.fn('DATE', sequelize.col('fecha_hora_inicio')), 'ASC']],
    raw: true,
  });

  return citas.map((c) => ({ fecha: c.fecha, total: parseInt(c.total, 10) }));
};

const citasPorProfesional = async ({ desde, hasta } = {}) => {
  const where = {};
  if (desde && hasta) {
    where.fechaHoraInicio = { [Op.between]: [new Date(desde), new Date(hasta)] };
  } else if (desde) {
    where.fechaHoraInicio = { [Op.gte]: new Date(desde) };
  } else if (hasta) {
    where.fechaHoraInicio = { [Op.lte]: new Date(hasta) };
  }

  const citas = await Cita.findAll({
    where,
    attributes: [
      'profesionalId',
      [sequelize.fn('COUNT', sequelize.col('id')), 'total'],
    ],
    include: [
      {
        model: Profesional,
        as: 'profesional',
        attributes: [],
        include: [{ model: Usuario, attributes: [] }],
      },
    ],
    group: ['profesionalId'],
    raw: true,
  });

  const result = await Promise.all(
    citas.map(async (c) => {
      const prof = await Profesional.findByPk(c.profesionalId, {
        include: [{ model: Usuario, attributes: ['nombre'] }],
      });
      return {
        profesionalId: c.profesionalId,
        profesionalNombre: prof ? prof.Usuario.nombre : 'Desconocido',
        total: parseInt(c.total, 10),
      };
    })
  );

  return result;
};

const clientesAtendidos = async ({ desde, hasta } = {}) => {
  const where = {};
  if (desde && hasta) {
    where.fechaHoraInicio = { [Op.between]: [new Date(desde), new Date(hasta)] };
  } else if (desde) {
    where.fechaHoraInicio = { [Op.gte]: new Date(desde) };
  } else if (hasta) {
    where.fechaHoraInicio = { [Op.lte]: new Date(hasta) };
  }

  const citas = await Cita.findAll({
    where,
    attributes: [
      'clienteId',
      [sequelize.fn('COUNT', sequelize.col('id')), 'totalCitas'],
    ],
    group: ['clienteId'],
    raw: true,
  });

  const totalClientes = citas.length;

  const result = await Promise.all(
    citas.map(async (c) => {
      const cliente = await Cliente.findByPk(c.clienteId, {
        attributes: ['id', 'nombre'],
      });
      return {
        clienteId: c.clienteId,
        clienteNombre: cliente ? cliente.nombre : 'Desconocido',
        totalCitas: parseInt(c.totalCitas, 10),
      };
    })
  );

  return {
    totalClientesUnicos: totalClientes,
    clientes: result,
  };
};

module.exports = { citasPorFecha, citasPorProfesional, clientesAtendidos };
