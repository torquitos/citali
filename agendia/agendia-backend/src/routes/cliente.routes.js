const { Router } = require('express');
const clienteController = require('../controllers/cliente.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { createClienteSchema, updateClienteSchema } = require('../validators/cliente.validator');

const router = Router();

router.use(authMiddleware);

router.get('/', clienteController.listar);
router.get('/:id', clienteController.obtenerPorId);
router.post('/', roleMiddleware('admin', 'recepcionista'), validate(createClienteSchema), clienteController.crear);
router.put('/:id', roleMiddleware('admin', 'recepcionista'), validate(updateClienteSchema), clienteController.actualizar);
router.delete('/:id', roleMiddleware('admin'), clienteController.eliminar);
router.get('/:id/historial', clienteController.historial);

module.exports = router;
