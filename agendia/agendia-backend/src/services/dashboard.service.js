const { Cita, Cliente, Profesional, Usuario } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

const resumen = async () => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const manana = new Date(hoy);
  manana.setDate(manana.getDate() + 1);

  const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

  const citasHoy = await Cita.count({
    where: {
      fechaHoraInicio: { [Op.between]: [hoy, manana] },
      estado: { [Op.notIn]: ['cancelada'] },
    },
  });

  const clientesNuevos = await Cliente.count({
    where: { createdAt: { [Op.gte]: inicioMes } },
  });

  const profesionalesActivos = await Profesional.count({
    where: { activo: 1 },
  });

  const citasPendientes = await Cita.count({
    where: { estado: 'pendiente' },
  });

  return {
    citasHoy,
    clientesNuevos,
    profesionalesActivos,
    citasPendientes,
  };
};

const citasHoy = async (usuarioId, rol) => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const manana = new Date(hoy);
  manana.setDate(manana.getDate() + 1);

  const where = {
    fechaHoraInicio: { [Op.between]: [hoy, manana] },
    estado: { [Op.notIn]: ['cancelada'] },
  };

  if (rol === 'profesional') {
    const profesional = await Profesional.findOne({ where: { usuarioId } });
    if (profesional) {
      where.profesionalId = profesional.id;
    }
  }

  const citas = await Cita.findAll({
    where,
    order: [['fechaHoraInicio', 'ASC']],
    include: [
      { model: Cliente, as: 'cliente', attributes: ['id', 'nombre', 'telefono'] },
      {
        model: Profesional,
        as: 'profesional',
        attributes: ['id'],
        include: [{ model: Usuario, attributes: ['nombre'] }],
      },
    ],
  });

  return citas;
};

const estadisticasSemanales = async () => {
  const hoy = new Date();
  const diaSemana = hoy.getDay();
  const diff = diaSemana === 0 ? 6 : diaSemana - 1;
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - diff);
  lunes.setHours(0, 0, 0, 0);
  const domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 7);

  const citas = await Cita.findAll({
    where: {
      fechaHoraInicio: { [Op.between]: [lunes, domingo] },
      estado: { [Op.notIn]: ['cancelada'] },
    },
    attributes: [
      [sequelize.fn('DATE', sequelize.col('fecha_hora_inicio')), 'fecha'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'total'],
    ],
    group: [sequelize.fn('DATE', sequelize.col('fecha_hora_inicio'))],
    order: [[sequelize.fn('DATE', sequelize.col('fecha_hora_inicio')), 'ASC']],
    raw: true,
  });

  const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
  const estadisticas = dias.map((dia, index) => {
    const fecha = new Date(lunes);
    fecha.setDate(lunes.getDate() + index);
    const fechaStr = fecha.toISOString().split('T')[0];
    const cita = citas.find((c) => c.fecha === fechaStr);
    return {
      dia,
      fecha: fechaStr,
      total: cita ? parseInt(cita.total, 10) : 0,
    };
  });

  return estadisticas;
};

module.exports = { resumen, citasHoy, estadisticasSemanales };
