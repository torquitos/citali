const { Router } = require('express');
const authRoutes = require('./auth.routes');
const usuarioRoutes = require('./usuario.routes');
const profesionalRoutes = require('./profesional.routes');
const clienteRoutes = require('./cliente.routes');
const especialidadRoutes = require('./especialidad.routes');
const citaRoutes = require('./cita.routes');
const horarioRoutes = require('./horario.routes');
const reporteRoutes = require('./reporte.routes');
const dashboardRoutes = require('./dashboard.routes');

const router = Router();

router.get('/health', (req, res) => {
  res.json({ ok: true, message: 'API Agendia funcionando' });
});

router.use('/auth', authRoutes);
router.use('/usuarios', usuarioRoutes);
router.use('/profesionales', profesionalRoutes);
router.use('/clientes', clienteRoutes);
router.use('/especialidades', especialidadRoutes);
router.use('/citas', citaRoutes);
router.use('/horarios', horarioRoutes);
router.use('/reportes', reporteRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
