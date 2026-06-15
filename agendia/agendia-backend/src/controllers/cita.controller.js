const citaService = require('../services/cita.service');
const { success } = require('../utils/apiResponse');

const listar = async (req, res, next) => {
  try {
    const result = await citaService.listar(req.query);
    success(res, result.data, 'Citas obtenidas exitosamente', 200, result.pagination);
  } catch (error) { next(error); }
};

const obtenerPorId = async (req, res, next) => {
  try {
    const cita = await citaService.obtenerPorId(req.params.id);
    success(res, cita, 'Cita obtenida exitosamente');
  } catch (error) { next(error); }
};

const crear = async (req, res, next) => {
  try {
    const cita = await citaService.crear(req.body, req.usuario.id);
    success(res, cita, 'Cita creada exitosamente', 201);
  } catch (error) { next(error); }
};

const actualizar = async (req, res, next) => {
  try {
    const cita = await citaService.actualizar(req.params.id, req.body);
    success(res, cita, 'Cita actualizada exitosamente');
  } catch (error) { next(error); }
};

const cambiarEstado = async (req, res, next) => {
  try {
    const { estado, motivoCancelacion } = req.body;
    const cita = await citaService.cambiarEstado(req.params.id, estado, motivoCancelacion);
    success(res, cita, 'Estado de cita actualizado exitosamente');
  } catch (error) { next(error); }
};

const eliminar = async (req, res, next) => {
  try {
    await citaService.eliminar(req.params.id);
    success(res, null, 'Cita eliminada exitosamente');
  } catch (error) { next(error); }
};

module.exports = { listar, obtenerPorId, crear, actualizar, cambiarEstado, eliminar };
