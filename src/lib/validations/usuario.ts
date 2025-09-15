// src/lib/validations/usuario.ts
import { z } from "zod";

export const usuarioSchema = z.object({
  nombre: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder los 100 caracteres"),
  email: z.string().email("El formato del correo electrónico no es válido"),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export type UsuarioInput = z.infer<typeof usuarioSchema>;
