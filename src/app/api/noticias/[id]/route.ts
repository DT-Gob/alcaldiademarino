// src/app/api/noticias/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { deleteNoticia, getNoticiaById, updateNoticia } from "@/lib/db";
import { noticiaSchema } from "@/lib/validations/noticia";
import type { Noticia } from "@prisma/client";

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

    const noticiaEliminada = await deleteNoticia(id);

    if (!noticiaEliminada) {
      return NextResponse.json(
        { error: "Noticia no encontrada" },
        { status: 404 },
      );
    }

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
      updateData.fecha = new Date(fecha);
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
