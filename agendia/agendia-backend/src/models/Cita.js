const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cita = sequelize.define('Cita', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  clienteId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'cliente_id',
  },
  profesionalId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'profesional_id',
  },
  usuarioId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'usuario_id',
  },
  fechaHoraInicio: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'fecha_hora_inicio',
  },
  fechaHoraFin: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'fecha_hora_fin',
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'confirmada', 'realizada', 'cancelada'),
    defaultValue: 'pendiente',
  },
  motivoCancelacion: {
    type: DataTypes.STRING(255),
    allowNull: true,
    field: 'motivo_cancelacion',
  },
  notas: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'citas',
  timestamps: true,
  underscored: true,
});

module.exports = Cita;
