const { Cita, Cliente, Profesional, Usuario, HorarioProfesional } = require('../models');
const ApiError = require('../utils/apiError');
const { Op } = require('sequelize');

const listar = async ({ fecha, profesionalId, clienteId, estado, desde, hasta, page = 1, limit = 10 } = {}) => {
  page = parseInt(page, 10);
  limit = parseInt(limit, 10);
  const offset = (page - 1) * limit;

  const where = {};
  if (fecha) {
    where.fechaHoraInicio = {
      [Op.between]: [new Date(`${fecha}T00:00:00`), new Date(`${fecha}T23:59:59`)],
    };
  }
  if (profesionalId) where.profesionalId = profesionalId;
  if (clienteId) where.clienteId = clienteId;
  if (estado) where.estado = estado;
  if (desde && hasta) {
    where.fechaHoraInicio = {
      [Op.between]: [new Date(desde), new Date(hasta)],
    };
  } else if (desde) {
    where.fechaHoraInicio = { [Op.gte]: new Date(desde) };
  } else if (hasta) {
    where.fechaHoraInicio = { [Op.lte]: new Date(hasta) };
  }

  const { count, rows } = await Cita.findAndCountAll({
    where,
    limit,
    offset,
    order: [['fechaHoraInicio', 'DESC']],
    include: [
      {
        model: Cliente,
        as: 'cliente',
        attributes: ['id', 'nombre'],
      },
      {
        model: Profesional,
        as: 'profesional',
        attributes: ['id'],
        include: [
          {
            model: Usuario,
            attributes: ['nombre'],
          },
        ],
      },
      {
        model: Usuario,
        as: 'creador',
        attributes: ['id', 'nombre'],
      },
    ],
  });

  return {
    data: rows,
    pagination: {
      total: count,
      page,
      limit,
      pages: Math.ceil(count / limit),
    },
  };
};

const obtenerPorId = async (id) => {
  const cita = await Cita.findByPk(id, {
    include: [
      { model: Cliente, as: 'cliente' },
      {
        model: Profesional,
        as: 'profesional',
        include: [{ model: Usuario, attributes: ['nombre', 'email'] }],
      },
      { model: Usuario, as: 'creador', attributes: ['id', 'nombre'] },
    ],
  });
  if (!cita) {
    throw ApiError.notFound('Cita no encontrada');
  }
  return cita;
};

const crear = async ({ clienteId, profesionalId, fecha, hora, notas }, usuarioId) => {
  const cliente = await Cliente.findByPk(clienteId);
  if (!cliente) {
    throw ApiError.notFound('Cliente no encontrado');
  }

  const profesional = await Profesional.findByPk(profesionalId);
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }

  const fechaHoraInicio = new Date(`${fecha}T${hora}:00`);
  const fechaHoraFin = new Date(fechaHoraInicio.getTime() + 30 * 60 * 1000);

  const diaSemana = fechaHoraInicio.getDay() === 0 ? 7 : fechaHoraInicio.getDay();

  const horario = await HorarioProfesional.findOne({
    where: {
      profesionalId,
      diaSemana,
      activo: 1,
      horaInicio: { [Op.lte]: hora },
      horaFin: { [Op.gt]: hora },
    },
  });

  if (!horario) {
    throw ApiError.badRequest('El profesional no tiene disponibilidad en ese horario');
  }

  const conflicto = await Cita.findOne({
    where: {
      profesionalId,
      estado: { [Op.notIn]: ['cancelada'] },
      [Op.and]: [
        { fechaHoraInicio: { [Op.lt]: fechaHoraFin } },
        { fechaHoraFin: { [Op.gt]: fechaHoraInicio } },
      ],
    },
  });

  if (conflicto) {
    throw ApiError.conflict('El profesional ya tiene una cita en ese horario');
  }

  const cita = await Cita.create({
    clienteId,
    profesionalId,
    usuarioId,
    fechaHoraInicio,
    fechaHoraFin,
    notas,
    estado: 'pendiente',
  });

  return obtenerPorId(cita.id);
};

const actualizar = async (id, data) => {
  const cita = await Cita.findByPk(id);
  if (!cita) {
    throw ApiError.notFound('Cita no encontrada');
  }

  if (cita.estado === 'realizada' || cita.estado === 'cancelada') {
    throw ApiError.badRequest('No se puede modificar una cita ya realizada o cancelada');
  }

  if (data.fecha || data.hora) {
    const fecha = data.fecha || cita.fechaHoraInicio.toISOString().split('T')[0];
    const hora = data.hora || cita.fechaHoraInicio.toTimeString().slice(0, 5);
    const fechaHoraInicio = new Date(`${fecha}T${hora}:00`);
    const fechaHoraFin = new Date(fechaHoraInicio.getTime() + 30 * 60 * 1000);

    const diaSemana = fechaHoraInicio.getDay() === 0 ? 7 : fechaHoraInicio.getDay();

    const horario = await HorarioProfesional.findOne({
      where: {
        profesionalId: cita.profesionalId,
        diaSemana,
        activo: 1,
        horaInicio: { [Op.lte]: hora },
        horaFin: { [Op.gt]: hora },
      },
    });

    if (!horario) {
      throw ApiError.badRequest('El profesional no tiene disponibilidad en ese horario');
    }

    const conflicto = await Cita.findOne({
      where: {
        profesionalId: cita.profesionalId,
        id: { [Op.ne]: id },
        estado: { [Op.notIn]: ['cancelada'] },
        [Op.and]: [
          { fechaHoraInicio: { [Op.lt]: fechaHoraFin } },
          { fechaHoraFin: { [Op.gt]: fechaHoraInicio } },
        ],
      },
    });

    if (conflicto) {
      throw ApiError.conflict('El profesional ya tiene una cita en ese horario');
    }

    data.fechaHoraInicio = fechaHoraInicio;
    data.fechaHoraFin = fechaHoraFin;
    delete data.fecha;
    delete data.hora;
  }

  await cita.update(data);
  return obtenerPorId(cita.id);
};

const cambiarEstado = async (id, estado, motivoCancelacion = null) => {
  const cita = await Cita.findByPk(id);
  if (!cita) {
    throw ApiError.notFound('Cita no encontrada');
  }

  const transiciones = {
    pendiente: ['confirmada', 'cancelada'],
    confirmada: ['realizada', 'cancelada'],
    realizada: [],
    cancelada: [],
  };

  if (!transiciones[cita.estado].includes(estado)) {
    throw ApiError.badRequest(`No se puede cambiar el estado de "${cita.estado}" a "${estado}"`);
  }

  cita.estado = estado;
  if (estado === 'cancelada') {
    cita.motivoCancelacion = motivoCancelacion;
  }
  await cita.save();

  return obtenerPorId(cita.id);
};

const eliminar = async (id) => {
  const cita = await Cita.findByPk(id);
  if (!cita) {
    throw ApiError.notFound('Cita no encontrada');
  }
  await cita.destroy();
};

module.exports = { listar, obtenerPorId, crear, actualizar, cambiarEstado, eliminar };
