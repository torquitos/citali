const profesionalService = require('../services/profesional.service');
const { success } = require('../utils/apiResponse');

const listar = async (req, res, next) => {
  try {
    const profesionales = await profesionalService.listar(req.query);
    success(res, profesionales, 'Profesionales obtenidos exitosamente');
  } catch (error) { next(error); }
};

const obtenerPorId = async (req, res, next) => {
  try {
    const profesional = await profesionalService.obtenerPorId(req.params.id);
    success(res, profesional, 'Profesional obtenido exitosamente');
  } catch (error) { next(error); }
};

const crear = async (req, res, next) => {
  try {
    const profesional = await profesionalService.crear(req.body);
    success(res, profesional, 'Profesional creado exitosamente', 201);
  } catch (error) { next(error); }
};

const actualizar = async (req, res, next) => {
  try {
    const profesional = await profesionalService.actualizar(req.params.id, req.body);
    success(res, profesional, 'Profesional actualizado exitosamente');
  } catch (error) { next(error); }
};

const eliminar = async (req, res, next) => {
  try {
    await profesionalService.eliminar(req.params.id);
    success(res, null, 'Profesional eliminado exitosamente');
  } catch (error) { next(error); }
};

const disponibilidad = async (req, res, next) => {
  try {
    const slots = await profesionalService.disponibilidad(req.params.id, req.query.fecha);
    success(res, slots, 'Disponibilidad obtenida exitosamente');
  } catch (error) { next(error); }
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar, disponibilidad };
