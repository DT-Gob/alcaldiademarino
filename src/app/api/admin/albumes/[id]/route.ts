import { prisma as db } from "@/lib/db";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { albumSchema } from "@/lib/validations/album";
import { z } from "zod";
import { unlink } from "fs/promises";
import { join } from "path";

// Obtener un álbum por ID
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const album = await db.album.findUnique({
      where: { id: parseInt(params.id, 10) },
      include: { imagenes: true },
    });

    if (!album) {
      return NextResponse.json(
        { message: "Álbum no encontrado" },
        { status: 404 },
      );
    }

    return NextResponse.json(album);
  } catch (error) {
    console.error("[GET_ALBUM_BY_ID]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// Eliminar un álbum
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const albumId = parseInt(params.id, 10);

    // 1. Obtener el álbum y sus imágenes antes de eliminar
    const album = await db.album.findUnique({
      where: { id: albumId },
      include: { imagenes: true },
    });

    if (!album) {
      return NextResponse.json({ message: "Álbum no encontrado" }, { status: 404 });
    }

    // 2. Eliminar los archivos de imagen del servidor
    if (album.imagenes && album.imagenes.length > 0) {
      const deletePromises = album.imagenes.map(async (imagen) => {
        try {
          const imagePath = join(process.cwd(), "public", imagen.url);
          await unlink(imagePath);
        } catch (fileError: any) {
          if (fileError.code !== "ENOENT") { // No es un error si el archivo no existe
            console.error(`Error al eliminar el archivo ${imagen.url}:`, fileError);
            // Opcional: decidir si fallar la operación completa si un archivo no se puede borrar
          }
        }
      });
      await Promise.all(deletePromises);
    }

    // 3. Eliminar el álbum de la base de datos (las imágenes se borran en cascada)
    await db.album.delete({
      where: { id: albumId },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[DELETE_ALBUM]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// Actualizar un álbum
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { titulo, lugar, fecha, imagenes } = albumSchema.parse(body);
    const albumId = parseInt(params.id, 10);

    const updatedAlbum = await db.$transaction(async (prisma) => {
      // 1. Actualizar los datos del álbum
      const album = await prisma.album.update({
        where: { id: albumId },
        data: {
          titulo,
          lugar,
          fecha: new Date(fecha),
        },
      });

      // 2. Obtener las imágenes actuales
      const existingImages = await prisma.imagenGaleria.findMany({
        where: { albumId },
      });
      const existingImageUrls = existingImages.map((img) => img.url);
      const incomingImageUrls = imagenes.map((img) => img.url);

      // 3. Determinar qué imágenes eliminar y cuáles añadir
      const imagesToDelete = existingImages.filter(
        (img: { url: string }) => !incomingImageUrls.includes(img.url),
      );
      const imagesToAdd = incomingImageUrls.filter(
        (url) => !existingImageUrls.includes(url),
      );

      // 4. Ejecutar las operaciones de borrado y creación
      if (imagesToDelete.length > 0) {
        await prisma.imagenGaleria.deleteMany({
          where: {
            id: { in: imagesToDelete.map((img) => img.id) },
          },
        });
      }

      if (imagesToAdd.length > 0) {
        await prisma.imagenGaleria.createMany({
          data: imagesToAdd.map((url) => ({
            url,
            albumId,
          })),
        });
      }

      return album;
    });

    return NextResponse.json(updatedAlbum);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Datos de entrada no válidos", errors: error.issues },
        { status: 400 },
      );
    }
    console.error("[PUT_ALBUM]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
