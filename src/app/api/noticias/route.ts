// src/app/api/noticias/route.ts
import { NextResponse } from "next/server";
import { createNoticia, getNoticias } from "@/lib/db";
import { noticiaSchema } from "@/lib/validations/noticia";
import { verifyAuth } from "@/lib/auth";
import type { Prisma } from "@prisma/client";

export async function POST(request: Request) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const userId = parseInt(session.id, 10);
    if (isNaN(userId)) {
      return NextResponse.json(
        { error: "ID de usuario inválido en el token" },
        { status: 400 },
      );
    }

    const json = await request.json();
    const parsed = noticiaSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos de entrada inválidos", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    // Convertir fecha a objeto Date y ajustarla al mediodía para evitar problemas de zona horaria
    const fechaAjustada = new Date(parsed.data.fecha);
    fechaAjustada.setUTCHours(12);

    const parsedData = {
      ...parsed.data,
      fecha: fechaAjustada,
    };

    // Generar slug si no se proporciona
    const slug =
      parsedData.slug ||
      parsedData.titulo
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Eliminar acentos
        .replace(/[^a-z0-9\s-]/g, "") // Quitar caracteres especiales
        .replace(/\s+/g, "-") // Reemplazar espacios por guiones
        .replace(/-+/g, "-") // Reemplazar múltiples guiones por uno solo
        .replace(/^-+|-+$/g, ""); // Quitar guiones al inicio y al final

    const dataToCreate: Prisma.NoticiaCreateInput = {
      titulo: parsedData.titulo,
      descripcion: parsedData.descripcion,
      categoria: parsedData.categoria,
      fecha: parsedData.fecha,
      contenido: parsedData.contenido || "",
      destacada: parsedData.destacada || false,
      fotografo: parsedData.fotografo ?? null,
      imagen_url: parsedData.imagen_url || null,
      slug: slug,
      autor: {
        connect: {
          id: userId,
        },
      },
    };

    const noticia = await createNoticia(dataToCreate);
    return NextResponse.json(noticia, { status: 201 });
  } catch (error: unknown) {
    console.error("Error al crear noticia en la API:", error);
    if (error instanceof Error) {
      // Asumimos que los errores de Prisma tienen una propiedad `code`
      if ("code" in error && error.code === "P2002") {
        return NextResponse.json(
          {
            error:
              "El slug de la noticia ya existe. Elija un título diferente.",
          },
          { status: 409 }, // 409 Conflict
        );
      }
      return NextResponse.json(
        { error: error.message || "Error al crear noticia" },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { error: "Error al crear noticia" },
      { status: 500 },
    );
  }
}

// También puedes exponer GET aquí si quieres una API pública para las noticias
export async function GET() {
  try {
    const noticias = await getNoticias();
    return NextResponse.json(noticias, { status: 200 });
  } catch (error: unknown) {
    console.error("Error al obtener noticias en la API:", error);
    let errorMessage = "Error al obtener noticias";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
