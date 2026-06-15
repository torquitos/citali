const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProfesionalEspecialidad = sequelize.define('ProfesionalEspecialidad', {
  profesionalId: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    field: 'profesional_id',
  },
  especialidadId: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    field: 'especialidad_id',
  },
}, {
  tableName: 'profesionales_especialidades',
  timestamps: false,
});

module.exports = ProfesionalEspecialidad;
