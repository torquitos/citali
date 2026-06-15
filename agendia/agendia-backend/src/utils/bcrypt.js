const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;

const encriptar = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

const comparar = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

module.exports = { encriptar, comparar };
