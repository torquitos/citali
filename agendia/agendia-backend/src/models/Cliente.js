const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true,
    unique: true,
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  direccion: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  nota: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'clientes',
  timestamps: true,
  underscored: true,
});

module.exports = Cliente;
