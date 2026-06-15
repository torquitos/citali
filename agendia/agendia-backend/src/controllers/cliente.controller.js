const clienteService = require('../services/cliente.service');
const { success } = require('../utils/apiResponse');

const listar = async (req, res, next) => {
  try {
    const result = await clienteService.listar(req.query);
    success(res, result.data, 'Clientes obtenidos exitosamente', 200, result.pagination);
  } catch (error) { next(error); }
};

const obtenerPorId = async (req, res, next) => {
  try {
    const cliente = await clienteService.obtenerPorId(req.params.id);
    success(res, cliente, 'Cliente obtenido exitosamente');
  } catch (error) { next(error); }
};

const crear = async (req, res, next) => {
  try {
    const cliente = await clienteService.crear(req.body);
    success(res, cliente, 'Cliente creado exitosamente', 201);
  } catch (error) { next(error); }
};

const actualizar = async (req, res, next) => {
  try {
    const cliente = await clienteService.actualizar(req.params.id, req.body);
    success(res, cliente, 'Cliente actualizado exitosamente');
  } catch (error) { next(error); }
};

const eliminar = async (req, res, next) => {
  try {
    await clienteService.eliminar(req.params.id);
    success(res, null, 'Cliente eliminado exitosamente');
  } catch (error) { next(error); }
};

const historial = async (req, res, next) => {
  try {
    const citas = await clienteService.historial(req.params.id);
    success(res, citas, 'Historial obtenido exitosamente');
  } catch (error) { next(error); }
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar, historial };
