const { Router } = require('express');
const reporteController = require('../controllers/reporte.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware('admin'));

router.get('/citas-por-fecha', reporteController.citasPorFecha);
router.get('/citas-por-profesional', reporteController.citasPorProfesional);
router.get('/clientes-atendidos', reporteController.clientesAtendidos);

module.exports = router;
