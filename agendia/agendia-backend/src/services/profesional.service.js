const { Usuario, Profesional, Especialidad, HorarioProfesional, Cita } = require('../models');
const { encriptar } = require('../utils/bcrypt');
const ApiError = require('../utils/apiError');
const sequelize = require('../config/database');
const { Op } = require('sequelize');

const listar = async ({ activo, especialidad } = {}) => {
  const where = {};
  if (activo !== undefined) {
    where.activo = activo === 'true' || activo === true ? 1 : 0;
  }

  const includeEspecialidad = especialidad
    ? {
        model: Especialidad,
        where: { id: especialidad },
        attributes: ['id', 'nombre'],
        through: { attributes: [] },
      }
    : {
        model: Especialidad,
        attributes: ['id', 'nombre'],
        through: { attributes: [] },
      };

  const profesionales = await Profesional.findAll({
    where,
    include: [
      {
        model: Usuario,
        attributes: ['nombre', 'email'],
      },
      includeEspecialidad,
    ],
    order: [['id', 'DESC']],
  });

  return profesionales;
};

const obtenerPorId = async (id) => {
  const profesional = await Profesional.findByPk(id, {
    include: [
      {
        model: Usuario,
        attributes: { exclude: ['password'] },
      },
      {
        model: Especialidad,
        attributes: ['id', 'nombre', 'descripcion'],
        through: { attributes: [] },
      },
      {
        model: HorarioProfesional,
      },
    ],
  });
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }
  return profesional;
};

const crear = async (data) => {
  const transaction = await sequelize.transaction();
  try {
    const existe = await Usuario.findOne({ where: { email: data.email } });
    if (existe) {
      throw ApiError.conflict('El email ya está registrado');
    }

    const hashedPassword = await encriptar(data.password);

    const usuario = await Usuario.create({
      nombre: data.nombre,
      email: data.email,
      password: hashedPassword,
      rol: 'profesional',
    }, { transaction });

    const profesional = await Profesional.create({
      usuarioId: usuario.id,
      telefono: data.telefono || null,
      direccion: data.direccion || null,
    }, { transaction });

    if (data.especialidadIds && data.especialidadIds.length > 0) {
      const especialidades = await Especialidad.findAll({
        where: { id: { [Op.in]: data.especialidadIds } },
      });
      await profesional.setEspecialidades(especialidades, { transaction });
    }

    await transaction.commit();

    const result = await Profesional.findByPk(profesional.id, {
      include: [
        { model: Usuario, attributes: ['nombre', 'email'] },
        { model: Especialidad, through: { attributes: [] } },
      ],
    });

    return result;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const actualizar = async (id, data) => {
  const profesional = await Profesional.findByPk(id);
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }

  const transaction = await sequelize.transaction();
  try {
    const updateData = {};
    if (data.telefono !== undefined) updateData.telefono = data.telefono;
    if (data.direccion !== undefined) updateData.direccion = data.direccion;
    if (data.activo !== undefined) updateData.activo = data.activo;

    if (Object.keys(updateData).length > 0) {
      await profesional.update(updateData, { transaction });
    }

    if (data.especialidadIds && data.especialidadIds.length > 0) {
      const especialidades = await Especialidad.findAll({
        where: { id: { [Op.in]: data.especialidadIds } },
      });
      await profesional.setEspecialidades(especialidades, { transaction });
    } else if (data.especialidadIds && data.especialidadIds.length === 0) {
      await profesional.setEspecialidades([], { transaction });
    }

    await transaction.commit();

    const result = await Profesional.findByPk(id, {
      include: [
        { model: Usuario, attributes: ['nombre', 'email'] },
        { model: Especialidad, through: { attributes: [] } },
      ],
    });

    return result;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const eliminar = async (id) => {
  const profesional = await Profesional.findByPk(id);
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }

  const citasCount = await Cita.count({ where: { profesionalId: id } });
  if (citasCount > 0) {
    throw ApiError.conflict('No se puede eliminar el profesional porque tiene citas asociadas');
  }

  const transaction = await sequelize.transaction();
  try {
    await profesional.destroy({ transaction });
    await Usuario.destroy({ where: { id: profesional.usuarioId }, transaction });
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const disponibilidad = async (profesionalId, fecha) => {
  const profesional = await Profesional.findByPk(profesionalId);
  if (!profesional) {
    throw ApiError.notFound('Profesional no encontrado');
  }

  const fechaObj = new Date(fecha + 'T00:00:00');
  const diaSemana = fechaObj.getDay() === 0 ? 7 : fechaObj.getDay();

  const horarios = await HorarioProfesional.findAll({
    where: {
      profesionalId,
      diaSemana,
      activo: 1,
    },
    order: [['horaInicio', 'ASC']],
  });

  if (horarios.length === 0) {
    return [];
  }

  const citasDelDia = await Cita.findAll({
    where: {
      profesionalId,
      fechaHoraInicio: {
        [Op.between]: [
          new Date(fecha + 'T00:00:00'),
          new Date(fecha + 'T23:59:59'),
        ],
      },
      estado: {
        [Op.notIn]: ['cancelada'],
      },
    },
    order: [['fechaHoraInicio', 'ASC']],
  });

  const slots = [];
  for (const horario of horarios) {
    const [hInicio, mInicio] = horario.horaInicio.split(':').map(Number);
    const [hFin, mFin] = horario.horaFin.split(':').map(Number);
    let inicioMinutos = hInicio * 60 + mInicio;
    const finMinutos = hFin * 60 + mFin;

    while (inicioMinutos + 30 <= finMinutos) {
      const slotInicio = new Date(fechaObj);
      slotInicio.setHours(Math.floor(inicioMinutos / 60), inicioMinutos % 60, 0, 0);
      const slotFin = new Date(slotInicio);
      slotFin.setMinutes(slotFin.getMinutes() + 30);

      const ocupado = citasDelDia.some((cita) => {
        const citaInicio = new Date(cita.fechaHoraInicio);
        const citaFin = new Date(cita.fechaHoraFin);
        return slotInicio < citaFin && slotFin > citaInicio;
      });

      if (!ocupado) {
        const hh = String(Math.floor(inicioMinutos / 60)).padStart(2, '0');
        const mm = String(inicioMinutos % 60).padStart(2, '0');
        slots.push({
          hora: `${hh}:${mm}`,
          disponible: true,
        });
      }

      inicioMinutos += 30;
    }
  }

  return slots;
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar, disponibilidad };
