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

const crypto = require('crypto');

const forgotPassword = async (email) => {
  const usuario = await Usuario.findOne({ where: { email } });
  if (!usuario) {
    return { message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.' };
  }

  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 3600000);

  usuario.resetPasswordToken = token;
  usuario.resetPasswordExpires = expires;
  await usuario.save();

  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${token}`;

  console.log(`[DEV] Token de recuperación para ${email}: ${token}`);
  console.log(`[DEV] URL: ${resetUrl}`);

  return {
    message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.',
    ...(process.env.NODE_ENV === 'development' && { resetToken: token, resetUrl }),
  };
};

const resetPassword = async (token, newPassword) => {
  const usuario = await Usuario.findOne({
    where: {
      resetPasswordToken: token,
      resetPasswordExpires: { [require('sequelize').Op.gt]: new Date() },
    },
  });

  if (!usuario) {
    throw ApiError.badRequest('El token es inválido o ha expirado');
  }

  usuario.password = await encriptar(newPassword);
  usuario.resetPasswordToken = null;
  usuario.resetPasswordExpires = null;
  await usuario.save();

  return { message: 'Contraseña restablecida exitosamente' };
};

module.exports = { login, register, getMe, changePassword, forgotPassword, resetPassword };
