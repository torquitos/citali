const { Router } = require('express');
const horarioController = require('../controllers/horario.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { bulkHorariosSchema } = require('../validators/horario.validator');

const router = Router();

router.use(authMiddleware);

router.get('/:profesionalId', horarioController.listar);
router.put('/:profesionalId', roleMiddleware('admin', 'profesional'), validate(bulkHorariosSchema), horarioController.actualizar);

module.exports = router;
