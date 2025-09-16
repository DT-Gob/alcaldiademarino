// src/app/api/noticias/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { deleteNoticia, getNoticiaById, updateNoticia } from "@/lib/db";
import { noticiaSchema } from "@/lib/validations/noticia";
import type { Noticia } from "@prisma/client";
import { join } from "path";
import { unlink } from "fs/promises";

// GET handler to fetch a single noticia by ID
export async function GET(
  request: NextRequest,
  context: { params: { id: string } },
) {
  try {
    const id = Number(context.params.id);
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const noticia = await getNoticiaById(id);
    if (!noticia) {
      return NextResponse.json(
        { error: "Noticia no encontrada" },
        { status: 404 },
      );
    }

    return NextResponse.json(noticia);
  } catch (error: unknown) {
    console.error("Error al obtener noticia por ID:", error);
    let errorMessage = "Error en el servidor";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: { id: string } },
) {
  try {
    const id = Number(context.params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID de noticia inválido" },
        { status: 400 },
      );
    }

    // 1. Obtener la noticia para saber la URL de la imagen
    const noticia = await getNoticiaById(id);
    if (!noticia) {
      return NextResponse.json(
        { error: "Noticia no encontrada" },
        { status: 404 },
      );
    }

    // 2. Si hay una URL de imagen, eliminar el archivo físico PRIMERO
    if (noticia.imagen_url) {
      try {
        const imagePath = join(process.cwd(), "public", noticia.imagen_url);
        await unlink(imagePath);
      } catch (fileError: any) {
        if (fileError.code !== "ENOENT") {
          console.error("Error al eliminar el archivo de imagen:", fileError);
          // Si no podemos borrar el archivo (y no es porque no existe), detenemos la operación
          // para evitar dejar un registro de BD sin su archivo correspondiente.
          return NextResponse.json(
            { error: "Error al eliminar el archivo de imagen del servidor." },
            { status: 500 },
          );
        }
        // Si el archivo no existe (ENOENT), simplemente lo registramos y continuamos.
        console.warn(`Archivo de imagen no encontrado, se procederá a eliminar solo de la BD: ${noticia.imagen_url}`);
      }
    }

    // 3. Eliminar la noticia de la base de datos
    await deleteNoticia(id);

    return NextResponse.json(
      { message: "Noticia eliminada con éxito" },
      { status: 200 },
    );
  } catch (error: unknown) {
    console.error("Error al eliminar noticia en la API:", error);
    let errorMessage = "Error al eliminar la noticia";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: { id: string } },
) {
  try {
    const id = Number(context.params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID de noticia inválido" },
        { status: 400 },
      );
    }

    const json = await request.json();
    // Usamos .partial() porque en una actualización pueden venir solo algunos campos
    const parsed = noticiaSchema.partial().safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos de entrada inválidos", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    const { fecha, ...rest } = parsed.data;

    const updateData: Partial<Omit<Noticia, "id">> = {
      ...rest,
    };

    if (fecha) {
      // Ajustar la fecha al mediodía para evitar problemas de zona horaria
      const fechaAjustada = new Date(fecha);
      fechaAjustada.setUTCHours(12);
      updateData.fecha = fechaAjustada;
    }

    // El slug no debe cambiar en una edición para mantener la URL estable
    delete updateData.slug;

    const noticiaActualizada = await updateNoticia(id, updateData);

    if (!noticiaActualizada) {
      return NextResponse.json(
        { error: "Noticia no encontrada o sin cambios" },
        { status: 404 },
      );
    }

    return NextResponse.json(noticiaActualizada, { status: 200 });
  } catch (error: unknown) {
    console.error("Error al actualizar noticia en la API:", error);
    let errorMessage = "Error al actualizar la noticia";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
