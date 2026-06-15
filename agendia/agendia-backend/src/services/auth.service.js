const { Usuario } = require('../models');
const { encriptar, comparar } = require('../utils/bcrypt');
const { generarToken } = require('../utils/jwt');
const ApiError = require('../utils/apiError');

const login = async (email, password) => {
  const usuario = await Usuario.findOne({ where: { email } });

  if (!usuario) {
    throw ApiError.unauthorized('Credenciales incorrectas');
  }

  if (!usuario.activo) {
    throw ApiError.forbidden('Cuenta desactivada. Contacta al administrador.');
  }

  const passwordValida = await comparar(password, usuario.password);
  if (!passwordValida) {
    throw ApiError.unauthorized('Credenciales incorrectas');
  }

  const payload = { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol };
  const token = generarToken(payload);

  return {
    token,
    usuario: payload,
  };
};

const register = async (data) => {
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

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
    activo: usuario.activo,
  };
};

const getMe = async (usuarioId) => {
  const usuario = await Usuario.findByPk(usuarioId, {
    attributes: { exclude: ['password'] },
  });

  if (!usuario) {
    throw ApiError.notFound('Usuario no encontrado');
  }

  return usuario;
};

const changePassword = async (usuarioId, oldPassword, newPassword) => {
  const usuario = await Usuario.findByPk(usuarioId);
  if (!usuario) {
    throw ApiError.notFound('Usuario no encontrado');
  }

  const passwordValida = await comparar(oldPassword, usuario.password);
  if (!passwordValida) {
    throw ApiError.badRequest('La contraseña actual es incorrecta');
  }

  usuario.password = await encriptar(newPassword);
  await usuario.save();

  return { message: 'Contraseña actualizada exitosamente' };
};

module.exports = { login, register, getMe, changePassword };
