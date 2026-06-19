require('dotenv').config();
const { sequelize, Usuario } = require('../../models');
const { encriptar } = require('../../utils/bcrypt');

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conectado a MySQL');

    const adminExists = await Usuario.findOne({ where: { email: 'admin@agendia.com' } });

    if (adminExists) {
      console.log('El admin ya existe, saltando seed.');
    } else {
      const hashedPassword = await encriptar('Admin123!');
      await Usuario.create({
        nombre: 'Administrador',
        email: 'admin@agendia.com',
        password: hashedPassword,
        rol: 'admin',
        activo: true,
      });
      console.log('Admin creado: admin@agendia.com / Admin123!');
    }

    await sequelize.close();
    console.log('Seed completado.');
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error.message);
    process.exit(1);
  }
};

seed();
