const { Cliente, Cita } = require('../models');
const ApiError = require('../utils/apiError');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

const listar = async ({ q, page = 1, limit = 10 } = {}) => {
  page = parseInt(page, 10);
  limit = parseInt(limit, 10);
  const offset = (page - 1) * limit;

  const where = {};
  if (q) {
    where[Op.or] = [
      { nombre: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
      { telefono: { [Op.like]: `%${q}%` } },
    ];
  }

  const { count, rows } = await Cliente.findAndCountAll({
    where,
    limit,
    offset,
    order: [['id', 'DESC']],
    attributes: {
      include: [
        [sequelize.fn('COUNT', sequelize.col('citas.id')), 'totalCitas'],
        [sequelize.fn('MAX', sequelize.col('citas.fecha_hora_inicio')), 'ultimaCita'],
      ],
    },
    include: [
      {
        model: Cita,
        as: 'citas',
        attributes: [],
      },
    ],
    group: ['Cliente.id'],
    subQuery: false,
  });

  const [{ count: totalCount }] = await Cliente.findAndCountAll({ where });

  return {
    data: rows,
    pagination: {
      total: totalCount,
      page,
      limit,
      pages: Math.ceil(totalCount / limit),
    },
  };
};

const obtenerPorId = async (id) => {
  const cliente = await Cliente.findByPk(id, {
    include: [
      {
        model: Cita,
        as: 'citas',
      },
    ],
  });
  if (!cliente) {
    throw ApiError.notFound('Cliente no encontrado');
  }
  return cliente;
};

const crear = async (data) => {
  if (data.email) {
    const existe = await Cliente.findOne({ where: { email: data.email } });
    if (existe) {
      throw ApiError.conflict('El email ya está registrado');
    }
  }
  const cliente = await Cliente.create(data);
  return cliente;
};

const actualizar = async (id, data) => {
  const cliente = await Cliente.findByPk(id);
  if (!cliente) {
    throw ApiError.notFound('Cliente no encontrado');
  }
  if (data.email && data.email !== cliente.email) {
    const existe = await Cliente.findOne({ where: { email: data.email } });
    if (existe) {
      throw ApiError.conflict('El email ya está registrado');
    }
  }
  await cliente.update(data);
  return cliente;
};

const eliminar = async (id) => {
  const cliente = await Cliente.findByPk(id);
  if (!cliente) {
    throw ApiError.notFound('Cliente no encontrado');
  }
  const citasCount = await Cita.count({ where: { clienteId: id } });
  if (citasCount > 0) {
    throw ApiError.conflict('No se puede eliminar el cliente porque tiene citas asociadas');
  }
  await cliente.destroy();
};

const historial = async (id) => {
  const cliente = await Cliente.findByPk(id);
  if (!cliente) {
    throw ApiError.notFound('Cliente no encontrado');
  }
  const citas = await Cita.findAll({
    where: { clienteId: id },
    order: [['fechaHoraInicio', 'DESC']],
  });
  return citas;
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar, historial };
