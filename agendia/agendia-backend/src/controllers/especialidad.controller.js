const especialidadService = require('../services/especialidad.service');
const { success } = require('../utils/apiResponse');

const listar = async (req, res, next) => {
  try {
    const especialidades = await especialidadService.listar();
    success(res, especialidades, 'Especialidades obtenidas exitosamente');
  } catch (error) { next(error); }
};

const crear = async (req, res, next) => {
  try {
    const especialidad = await especialidadService.crear(req.body);
    success(res, especialidad, 'Especialidad creada exitosamente', 201);
  } catch (error) { next(error); }
};

const actualizar = async (req, res, next) => {
  try {
    const especialidad = await especialidadService.actualizar(req.params.id, req.body);
    success(res, especialidad, 'Especialidad actualizada exitosamente');
  } catch (error) { next(error); }
};

const eliminar = async (req, res, next) => {
  try {
    await especialidadService.eliminar(req.params.id);
    success(res, null, 'Especialidad eliminada exitosamente');
  } catch (error) { next(error); }
};

module.exports = { listar, crear, actualizar, eliminar };
