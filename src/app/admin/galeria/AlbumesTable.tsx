"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { es } from "date-fns/locale";

type Album = {
  id: number;
  titulo: string;
  lugar: string;
  fecha: string;
  _count: {
    imagenes: number;
  };
};

interface AlbumesTableProps {
  initialAlbums: Album[];
}

export default function AlbumesTable({ initialAlbums }: AlbumesTableProps) {
  const [albums, setAlbums] = useState(initialAlbums);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        "¿Está seguro de que desea eliminar este álbum? Esta acción no se puede deshacer.",
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/albumes/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("No se pudo eliminar el álbum.");
      }

      setAlbums(albums.filter((album) => album.id !== id));
      // Opcional: mostrar un toast o alerta de éxito
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error desconocido.");
      }
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      {error && <p className="text-red-500 p-4">{`Error: ${error}`}</p>}
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Título
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Lugar
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Fecha
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
              Imágenes
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {albums.length > 0 ? (
            albums.map((album) => (
              <tr key={album.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{album.titulo}</td>
                <td className="px-6 py-4">{album.lugar}</td>
                <td className="px-6 py-4">
                  {format(new Date(album.fecha), "d 'de' MMMM 'de' yyyy", {
                    locale: es,
                  })}
                </td>
                <td className="px-6 py-4 text-center">
                  {album._count.imagenes}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex space-x-2 justify-end">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/galeria/editar/${album.id}`}>
                        Editar
                      </Link>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(album.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-8 text-gray-500">
                No se encontraron álbumes.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
