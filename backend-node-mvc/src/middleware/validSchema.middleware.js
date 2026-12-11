export const validateSchema = (schema, property = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[property]);

    if (!result.success) {
      const formattedErrors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return res.status(400).json({
        ok: false,
        message: "Error de validación en los datos enviados",
        error: formattedErrors,
      });
    }

    req[property] = result.data;

    next();
  };
};
