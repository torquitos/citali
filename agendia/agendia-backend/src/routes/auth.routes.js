const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { loginSchema, registerSchema, forgotPasswordSchema, resetPasswordSchema } = require('../validators/auth.validator');
const rateLimit = require('express-rate-limit');

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { ok: false, message: 'Demasiados intentos. Intenta en 15 minutos.' },
});

router.post('/login', loginLimiter, validate(loginSchema), authController.login);
router.post('/register', authMiddleware, roleMiddleware('admin'), validate(registerSchema), authController.register);
router.get('/me', authMiddleware, authController.getMe);
router.patch('/change-password', authMiddleware, authController.changePassword);
router.post('/forgot-password', validate(forgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password/:token', validate(resetPasswordSchema), authController.resetPassword);

module.exports = router;
