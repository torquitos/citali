const { Especialidad } = require('../models');
const ApiError = require('../utils/apiError');

const listar = async () => {
  const especialidades = await Especialidad.findAll({
    order: [['nombre', 'ASC']],
  });
  return especialidades;
};

const crear = async (data) => {
  const existe = await Especialidad.findOne({ where: { nombre: data.nombre } });
  if (existe) {
    throw ApiError.conflict('La especialidad ya existe');
  }
  const especialidad = await Especialidad.create(data);
  return especialidad;
};

const actualizar = async (id, data) => {
  const especialidad = await Especialidad.findByPk(id);
  if (!especialidad) {
    throw ApiError.notFound('Especialidad no encontrada');
  }
  if (data.nombre && data.nombre !== especialidad.nombre) {
    const existe = await Especialidad.findOne({ where: { nombre: data.nombre } });
    if (existe) {
      throw ApiError.conflict('La especialidad ya existe');
    }
  }
  await especialidad.update(data);
  return especialidad;
};

const eliminar = async (id) => {
  const especialidad = await Especialidad.findByPk(id);
  if (!especialidad) {
    throw ApiError.notFound('Especialidad no encontrada');
  }
  await especialidad.destroy();
};

module.exports = { listar, crear, actualizar, eliminar };
