const reporteService = require('../services/reporte.service');
const { success } = require('../utils/apiResponse');

const citasPorFecha = async (req, res, next) => {
  try {
    const data = await reporteService.citasPorFecha(req.query);
    success(res, data, 'Reporte de citas por fecha obtenido exitosamente');
  } catch (error) { next(error); }
};

const citasPorProfesional = async (req, res, next) => {
  try {
    const data = await reporteService.citasPorProfesional(req.query);
    success(res, data, 'Reporte de citas por profesional obtenido exitosamente');
  } catch (error) { next(error); }
};

const clientesAtendidos = async (req, res, next) => {
  try {
    const data = await reporteService.clientesAtendidos(req.query);
    success(res, data, 'Reporte de clientes atendidos obtenido exitosamente');
  } catch (error) { next(error); }
};

module.exports = { citasPorFecha, citasPorProfesional, clientesAtendidos };
