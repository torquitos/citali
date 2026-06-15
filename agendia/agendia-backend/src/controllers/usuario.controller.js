const usuarioService = require('../services/usuario.service');
const { success } = require('../utils/apiResponse');

const listar = async (req, res, next) => {
  try {
    const result = await usuarioService.listar(req.query);
    success(res, result.data, 'Usuarios obtenidos exitosamente', 200, result.pagination);
  } catch (error) { next(error); }
};

const obtenerPorId = async (req, res, next) => {
  try {
    const usuario = await usuarioService.obtenerPorId(req.params.id);
    success(res, usuario, 'Usuario obtenido exitosamente');
  } catch (error) { next(error); }
};

const crear = async (req, res, next) => {
  try {
    const usuario = await usuarioService.crear(req.body);
    success(res, usuario, 'Usuario creado exitosamente', 201);
  } catch (error) { next(error); }
};

const actualizar = async (req, res, next) => {
  try {
    const usuario = await usuarioService.actualizar(req.params.id, req.body);
    success(res, usuario, 'Usuario actualizado exitosamente');
  } catch (error) { next(error); }
};

const toggleActivo = async (req, res, next) => {
  try {
    const usuario = await usuarioService.toggleActivo(req.params.id);
    success(res, usuario, 'Estado de usuario actualizado exitosamente');
  } catch (error) { next(error); }
};

const eliminar = async (req, res, next) => {
  try {
    await usuarioService.eliminar(req.params.id);
    success(res, null, 'Usuario eliminado exitosamente');
  } catch (error) { next(error); }
};

module.exports = { listar, obtenerPorId, crear, actualizar, toggleActivo, eliminar };
