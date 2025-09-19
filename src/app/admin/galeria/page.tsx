import Link from "next/link";
import { Button } from "@/components/ui/button";
import AlbumesTable from "./AlbumesTable";
import { Suspense } from "react";
import { prisma as db } from "@/lib/db";

// Revalidar los datos en cada visita para asegurar que la información esté fresca
export const revalidate = 0;

async function getAlbums() {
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
    return albums;
  } catch (error) {
    console.error("Error al obtener álbumes de la DB:", error);
    throw new Error("No se pudieron cargar los álbumes.");
  }
}

export default async function PanelGaleria() {
  const albums = await getAlbums();

  return (
    <div>
      <div className="flex justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Gestión de Galería de Fotos
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Cree, edite y elimine álbumes de fotos.
          </p>
        </div>
        <Button
          asChild
          className="bg-green-600 hover:bg-green-700 flex-shrink-0"
        >
          <Link href="/admin/galeria/nuevo">+ Nuevo Álbum</Link>
        </Button>
      </div>

      <Suspense fallback={<p>Cargando álbumes...</p>}>
        <AlbumesTable initialAlbums={albums} />
      </Suspense>
    </div>
  );
}
