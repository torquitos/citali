const { Router } = require('express');
const especialidadController = require('../controllers/especialidad.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

const router = Router();

router.use(authMiddleware);

router.get('/', especialidadController.listar);
router.post('/', roleMiddleware('admin'), especialidadController.crear);
router.put('/:id', roleMiddleware('admin'), especialidadController.actualizar);
router.delete('/:id', roleMiddleware('admin'), especialidadController.eliminar);

module.exports = router;
