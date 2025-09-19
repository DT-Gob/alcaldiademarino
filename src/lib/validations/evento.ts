import { z } from "zod";

export const eventoSchema = z.object({
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
  lugar: z.string().min(3, "El lugar debe tener al menos 3 caracteres"),
  fecha: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "La fecha debe ser válida",
  }),
  hora: z.string().regex(/^(0[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/i, "El formato de la hora debe ser HH:mm AM/PM"),
});
