import { prisma as db } from "@/lib/db";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { albumSchema } from "@/lib/validations/album";
import { z } from "zod";

export async function GET() {
  try {
    const albums = await db.album.findMany({
      orderBy: {
        fecha: "desc",
      },
      include: {
        _count: {
          select: { imagenes: true },
        },
        imagenes: {
          take: 1,
          select: {
            url: true,
          },
        },
      },
    });
    return NextResponse.json(albums);
  } catch (error) {
    console.error("[GET_ALBUMS]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  console.log("\n[POST_ALBUM] Iniciando creación de álbum...");
  try {
    const session = await verifyAuth();
    if (!session) {
      console.error("[POST_ALBUM] Error: No autorizado.");
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }
    console.log("[POST_ALBUM] Sesión de usuario verificada.");

    const body = await req.json();
    const { titulo, lugar, fecha, imagenes } = albumSchema.parse(body);
    console.log(`[POST_ALBUM] Datos del álbum parseados: ${titulo}, ${imagenes.length} imágenes`);

    console.log("[POST_ALBUM] Iniciando transacción en la base de datos...");
    const newAlbum = await db.$transaction(async (prisma) => {
      console.log("[POST_ALBUM] Dentro de la transacción: Creando registro de Álbum...");
      const album = await prisma.album.create({
        data: {
          titulo,
          lugar,
          fecha: new Date(fecha),
        },
      });
      console.log(`[POST_ALBUM] Álbum creado con ID: ${album.id}. Creando registros de imágenes...`);

      await prisma.imagenGaleria.createMany({
        data: imagenes.map((img) => ({
          url: img.url,
          albumId: album.id,
        })),
      });
      console.log(`[POST_ALBUM] ${imagenes.length} registros de imágenes creados.`);

      return album;
    });
    console.log("[POST_ALBUM] Transacción completada exitosamente.");

    return NextResponse.json(newAlbum, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("[POST_ALBUM] Error de validación de Zod:", error.issues);
      return NextResponse.json(
        { message: "Datos de entrada no válidos", errors: error.issues },
        { status: 400 },
      );
    }
    console.error("[POST_ALBUM] Error inesperado:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
