const { Usuario } = require('../models');
const { encriptar } = require('../utils/bcrypt');
const ApiError = require('../utils/apiError');
const { Op } = require('sequelize');

const listar = async ({ q, page = 1, limit = 10 } = {}) => {
  page = parseInt(page, 10);
  limit = parseInt(limit, 10);
  const offset = (page - 1) * limit;

  const where = {};
  if (q) {
    where[Op.or] = [
      { nombre: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
    ];
  }

  const { count, rows } = await Usuario.findAndCountAll({
    where,
    attributes: { exclude: ['password'] },
    limit,
    offset,
    order: [['id', 'DESC']],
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
  const usuario = await Usuario.findByPk(id, {
    attributes: { exclude: ['password'] },
  });
  if (!usuario) {
    throw ApiError.notFound('Usuario no encontrado');
  }
  return usuario;
};

const crear = async (data) => {
  const existe = await Usuario.findOne({ where: { email: data.email } });
  if (existe) {
    throw ApiError.conflict('El email ya está registrado');
  }

  const hashedPassword = await encriptar(data.password);

  const usuario = await Usuario.create({
    nombre: data.nombre,
    email: data.email,
    password: hashedPassword,
    rol: data.rol,
  });

  const { password, ...result } = usuario.toJSON();
  return result;
};

const actualizar = async (id, data) => {
  const usuario = await Usuario.findByPk(id);
  if (!usuario) {
    throw ApiError.notFound('Usuario no encontrado');
  }

  if (data.email && data.email !== usuario.email) {
    const existe = await Usuario.findOne({ where: { email: data.email } });
    if (existe) {
      throw ApiError.conflict('El email ya está registrado');
    }
  }

  if (data.password) {
    data.password = await encriptar(data.password);
  }

  await usuario.update(data);

  const { password, ...result } = usuario.toJSON();
  return result;
};

const toggleActivo = async (id) => {
  const usuario = await Usuario.findByPk(id);
  if (!usuario) {
    throw ApiError.notFound('Usuario no encontrado');
  }

  usuario.activo = !usuario.activo;
  await usuario.save();

  const { password, ...result } = usuario.toJSON();
  return result;
};

const eliminar = async (id) => {
  const usuario = await Usuario.findByPk(id);
  if (!usuario) {
    throw ApiError.notFound('Usuario no encontrado');
  }
  await usuario.destroy();
};

module.exports = { listar, obtenerPorId, crear, actualizar, toggleActivo, eliminar };
