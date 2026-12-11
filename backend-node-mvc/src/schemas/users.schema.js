import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({
      required_error: "El nombre es obligatorio",
      invalid_type_error: "El nombre debe ser una cadena de texto válida",
    })
    .trim()
    .min(3, "El mínimo de caracteres son 3 para el nombre")
    .max(50, "El máximo de caracteres permitidos son 50 para el nombre"),

  email: z
    .string({
      required_error: "El correo es obligatorio",
      invalid_type_error: "El correo debe ser una cadena de texto válida",
    })
    .trim()
    .toLowerCase()
    .email("El formato del correo no es válido")
    .min(8, "El correo debe tener al menos 8 caracteres")
    .max(100, "El correo no puede superar los 100 caracteres"),

  password: z
    .string({
      required_error: "La contraseña es obligatoria",
      invalid_type_error: "La contraseña debe ser una cadena de texto válida",
    })
    .min(8, "La contraseña debe contener mínimo 8 caracteres")
    .max(64, "La contraseña no puede superar los 64 caracteres")
    .regex(/[A-Z]/, "La contraseña debe tener al menos una (1) letra mayúscula")
    .regex(/[0-9]/, "La contraseña debe tener al menos un (1) número")
    .regex(
      /[^A-Za-z0-9]/,
      "La contraseña debe tener al menos un (1) carácter especial (ej. @, #, $, %)",
    ),

  status: z
    .boolean({
      invalid_type_error: "El estado debe ser verdadero o falso",
    })
    .default(true),
});

export const updateUserSchema = createUserSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes enviar al menos un campo para actualizar",
  });

export const userIdSchema = z.object({
  id: z.coerce
    .number({ invalid_type_error: "El ID debe ser un número" })
    .int("El ID debe ser un número entero")
    .positive("El ID debe ser mayor a 0"),
});
