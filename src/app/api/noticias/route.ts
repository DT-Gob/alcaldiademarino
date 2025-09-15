// src/app/api/noticias/route.ts
import { NextResponse } from "next/server";
import { createNoticia, getNoticias } from "@/lib/db";
import { noticiaSchema } from "@/lib/validations/noticia";
import type { Noticia } from "@prisma/client";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = noticiaSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos de entrada inválidos", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    // Convertir fecha a objeto Date para Prisma
    const parsedData = {
      ...parsed.data,
      fecha: new Date(parsed.data.fecha),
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

    const dataToCreate: Omit<Noticia, "id"> = {
      ...parsedData,
      slug: slug,
      imagen_url: parsedData.imagen_url || null,
      fotografo: parsedData.fotografo ?? null, // Asegura que sea null si es undefined
      contenido: parsedData.contenido || '', // Provee un valor por defecto
      destacada: parsedData.destacada || false, // Provee un valor por defecto
      autor: parsedData.autor || 'Prensa GBNE', // Provee un valor por defecto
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
