const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const HorarioProfesional = sequelize.define('HorarioProfesional', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  profesionalId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'profesional_id',
  },
  diaSemana: {
    type: DataTypes.TINYINT,
    allowNull: false,
    field: 'dia_semana',
  },
  horaInicio: {
    type: DataTypes.TIME,
    allowNull: false,
    field: 'hora_inicio',
  },
  horaFin: {
    type: DataTypes.TIME,
    allowNull: false,
    field: 'hora_fin',
  },
  activo: {
    type: DataTypes.TINYINT,
    defaultValue: 1,
  },
}, {
  tableName: 'horarios_profesionales',
  timestamps: false,
});

module.exports = HorarioProfesional;
