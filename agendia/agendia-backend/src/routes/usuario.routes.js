const { Router } = require('express');
const usuarioController = require('../controllers/usuario.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { createUsuarioSchema, updateUsuarioSchema } = require('../validators/usuario.validator');

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware('admin'));

router.get('/', usuarioController.listar);
router.get('/:id', usuarioController.obtenerPorId);
router.post('/', validate(createUsuarioSchema), usuarioController.crear);
router.put('/:id', validate(updateUsuarioSchema), usuarioController.actualizar);
router.patch('/:id/activar', usuarioController.toggleActivo);
router.delete('/:id', usuarioController.eliminar);

module.exports = router;
