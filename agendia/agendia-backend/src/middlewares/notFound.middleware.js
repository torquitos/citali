const notFoundHandler = (req, res) => {
  res.status(404).json({
    ok: false,
    message: `Ruta ${req.originalUrl} no encontrada`,
  });
};

module.exports = notFoundHandler;
