const horarioService = require('../services/horario.service');
const { success } = require('../utils/apiResponse');

const listar = async (req, res, next) => {
  try {
    const horarios = await horarioService.listar(req.params.profesionalId);
    success(res, horarios, 'Horarios obtenidos exitosamente');
  } catch (error) { next(error); }
};

const actualizar = async (req, res, next) => {
  try {
    const horarios = await horarioService.actualizar(req.params.profesionalId, req.body.horarios);
    success(res, horarios, 'Horarios actualizados exitosamente');
  } catch (error) { next(error); }
};

module.exports = { listar, actualizar };
