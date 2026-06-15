const dashboardService = require('../services/dashboard.service');
const { success } = require('../utils/apiResponse');

const resumen = async (req, res, next) => {
  try {
    const data = await dashboardService.resumen();
    success(res, data, 'Resumen obtenido exitosamente');
  } catch (error) { next(error); }
};

const citasHoy = async (req, res, next) => {
  try {
    const citas = await dashboardService.citasHoy(req.usuario.id, req.usuario.rol);
    success(res, citas, 'Citas de hoy obtenidas exitosamente');
  } catch (error) { next(error); }
};

const estadisticasSemanales = async (req, res, next) => {
  try {
    const estadisticas = await dashboardService.estadisticasSemanales();
    success(res, estadisticas, 'Estadísticas semanales obtenidas exitosamente');
  } catch (error) { next(error); }
};

module.exports = { resumen, citasHoy, estadisticasSemanales };
