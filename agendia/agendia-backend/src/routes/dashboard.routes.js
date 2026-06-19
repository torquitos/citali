const { Router } = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

const router = Router();

router.use(authMiddleware);

router.get('/resumen', roleMiddleware('admin', 'profesional'), dashboardController.resumen);
router.get('/citas-hoy', dashboardController.citasHoy);
router.get('/estadisticas-semanales', roleMiddleware('admin'), dashboardController.estadisticasSemanales);

module.exports = router;
