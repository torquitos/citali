const authService = require('../services/auth.service');
const { success } = require('../utils/apiResponse');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await authService.login(email, password);
    success(res, data, 'Inicio de sesión exitoso');
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    const usuario = await authService.register(req.body);
    success(res, usuario, 'Usuario creado exitosamente', 201);
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const usuario = await authService.getMe(req.usuario.id);
    success(res, usuario, 'Perfil obtenido exitosamente');
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const result = await authService.changePassword(req.usuario.id, oldPassword, newPassword);
    success(res, result, 'Contraseña actualizada exitosamente');
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const result = await authService.forgotPassword(email);
    success(res, result, 'Solicitud de recuperación procesada');
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    const result = await authService.resetPassword(token, password);
    success(res, result, 'Contraseña restablecida exitosamente');
  } catch (error) {
    next(error);
  }
};

module.exports = { login, register, getMe, changePassword, forgotPassword, resetPassword };
