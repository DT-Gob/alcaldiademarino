import { z } from "zod";

export const albumSchema = z.object({
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  lugar: z.string().min(3, "El lugar debe tener al menos 3 caracteres"),
  fecha: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "La fecha debe ser una fecha válida",
  }),
  imagenes: z
    .array(
      z.object({
        url: z.string().min(1, "La URL de la imagen no puede estar vacía"),
      }),
    )
    .min(1, "Debe subir al menos una imagen"),
});
