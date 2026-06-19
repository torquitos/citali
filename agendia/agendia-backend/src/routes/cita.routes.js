const { Router } = require('express');
const citaController = require('../controllers/cita.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { createCitaSchema, updateEstadoSchema } = require('../validators/cita.validator');

const router = Router();

router.use(authMiddleware);

router.get('/', citaController.listar);
router.get('/:id', citaController.obtenerPorId);
router.post('/', roleMiddleware('admin', 'recepcionista'), validate(createCitaSchema), citaController.crear);
router.put('/:id', roleMiddleware('admin', 'recepcionista'), citaController.actualizar);
router.patch('/:id/estado', validate(updateEstadoSchema), citaController.cambiarEstado);
router.delete('/:id', roleMiddleware('admin'), citaController.eliminar);

module.exports = router;
