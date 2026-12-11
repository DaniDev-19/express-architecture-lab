export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === "23505") {
    return res.status(409).json({
      ok: false,
      message: "El nombre de usuario o correo ya están registrados",
      detail: err.detail,
    });
  }

  if (err.code === "22P02") {
    return res.status(400).json({
      ok: false,
      message: "Formato de parámetro inválido en la consulta",
    });
  }

  res.status(err.status || 500).json({
    ok: false,
    message: err.message || "Error interno en el servidor",
  });
};
