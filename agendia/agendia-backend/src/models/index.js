const sequelize = require('../config/database');

const Usuario = require('./Usuario');
const Profesional = require('./Profesional');
const Cliente = require('./Cliente');
const Cita = require('./Cita');
const Especialidad = require('./Especialidad');
const ProfesionalEspecialidad = require('./ProfesionalEspecialidad');
const HorarioProfesional = require('./HorarioProfesional');

// Usuario <-> Profesional (1:1)
Usuario.hasOne(Profesional, { foreignKey: 'usuarioId' });
Profesional.belongsTo(Usuario, { foreignKey: 'usuarioId' });

// Profesional <-> HorarioProfesional (1:N)
Profesional.hasMany(HorarioProfesional, { foreignKey: 'profesionalId' });
HorarioProfesional.belongsTo(Profesional, { foreignKey: 'profesionalId' });

// Profesional <-> Especialidad (N:M)
Profesional.belongsToMany(Especialidad, {
  through: ProfesionalEspecialidad,
  foreignKey: 'profesionalId',
});
Especialidad.belongsToMany(Profesional, {
  through: ProfesionalEspecialidad,
  foreignKey: 'especialidadId',
});

// Profesional <-> Cita (1:N, como profesional asignado)
Profesional.hasMany(Cita, { foreignKey: 'profesionalId', as: 'citas' });
Cita.belongsTo(Profesional, { foreignKey: 'profesionalId', as: 'profesional' });

// Cliente <-> Cita (1:N)
Cliente.hasMany(Cita, { foreignKey: 'clienteId', as: 'citas' });
Cita.belongsTo(Cliente, { foreignKey: 'clienteId', as: 'cliente' });

// Usuario <-> Cita (1:N, como creador de la cita)
Usuario.hasMany(Cita, { foreignKey: 'usuarioId', as: 'citasCreadas' });
Cita.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'creador' });

module.exports = {
  sequelize,
  Usuario,
  Profesional,
  Cliente,
  Cita,
  Especialidad,
  ProfesionalEspecialidad,
  HorarioProfesional,
};
