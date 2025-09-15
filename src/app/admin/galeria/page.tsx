import Link from "next/link";
import { Button } from "@/components/ui/button";
import AlbumesTable from "./AlbumesTable";
import { Suspense } from "react";

// Revalidar los datos en cada visita para asegurar que la información esté fresca
export const revalidate = 0;

async function getAlbums() {
  // NOTA: En el servidor, debemos usar la URL absoluta de la API.
  // Asumimos que la app corre en localhost:3000 en desarrollo.
  // En producción, esto debería ser una variable de entorno.
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/admin/albumes`, {
    cache: "no-store", // Asegura que los datos se obtienen en cada request
  });

  if (!res.ok) {
    throw new Error("Error al obtener los álbumes desde la API");
  }
  return res.json();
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
