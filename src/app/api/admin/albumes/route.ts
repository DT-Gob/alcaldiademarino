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
      },
    });
    return NextResponse.json(albums);
  } catch (error) {
    console.error("[GET_ALBUMS]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { titulo, lugar, fecha, imagenes } = albumSchema.parse(body);

    const newAlbum = await db.$transaction(async (prisma) => {
      const album = await prisma.album.create({
        data: {
          titulo,
          lugar,
          fecha: new Date(fecha),
        },
      });

      await prisma.imagenGaleria.createMany({
        data: imagenes.map((img) => ({
          url: img.url,
          albumId: album.id,
        })),
      });

      return album;
    });

    return NextResponse.json(newAlbum, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Datos de entrada no válidos", errors: error.issues },
        { status: 400 },
      );
    }
    console.error("[POST_ALBUM]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
