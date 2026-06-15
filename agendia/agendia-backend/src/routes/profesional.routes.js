const { Router } = require('express');
const profesionalController = require('../controllers/profesional.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { createProfesionalSchema, updateProfesionalSchema } = require('../validators/profesional.validator');

const router = Router();

router.use(authMiddleware);

router.get('/', profesionalController.listar);
router.get('/:id', profesionalController.obtenerPorId);
router.post('/', roleMiddleware('admin'), validate(createProfesionalSchema), profesionalController.crear);
router.put('/:id', roleMiddleware('admin'), validate(updateProfesionalSchema), profesionalController.actualizar);
router.delete('/:id', roleMiddleware('admin'), profesionalController.eliminar);
router.get('/:id/disponibilidad', profesionalController.disponibilidad);

module.exports = router;
