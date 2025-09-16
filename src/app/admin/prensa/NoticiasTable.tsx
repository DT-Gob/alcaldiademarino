// src/app/admin/prensa/NoticiasTable.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Noticia, Usuario } from "@prisma/client";

// Tipo para la noticia que llega al cliente, con el autor anidado
type NoticiaConAutor = Omit<Noticia, "fecha" | "autorId"> & {
  fecha: string;
  autor: Usuario;
};

interface NoticiasTableProps {
  noticias: NoticiaConAutor[];
}

export default function NoticiasTable({
  noticias: initialNoticias,
}: NoticiasTableProps) {
  const [noticias, setNoticias] = useState<NoticiaConAutor[]>(initialNoticias);
  const router = useRouter();

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de que quieres eliminar esta noticia?")) {
      return;
    }

    try {
      const res = await fetch(`/api/noticias/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Actualización instantánea del estado en el cliente para una UX fluida.
        setNoticias((prevNoticias) =>
          prevNoticias.filter((noticia) => noticia.id !== id),
        );
        // Opcional: podrías usar una notificación no bloqueante (toast) aquí.
        console.log("Noticia eliminada con éxito.");
      } else {
        const data = await res.json();
        alert(data.error || "Error al eliminar la noticia.");
      }
    } catch (err) {
      alert("Error de conexión al eliminar la noticia.");
      console.error(err);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Título
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Redacción
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Categoría
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Fecha
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {noticias.length > 0 ? (
            noticias.map((noticia) => (
              <tr key={noticia.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{noticia.titulo}</td>
                <td className="px-6 py-4">{noticia.autor.nombre}</td>
                <td className="px-6 py-4">{noticia.categoria}</td>
                <td className="px-6 py-4">
                  {new Date(noticia.fecha).toLocaleDateString("es-VE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "America/Caracas", // Forzar zona horaria de Venezuela
                  })}
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/prensa/editar/${noticia.id}`}>
                        Editar
                      </Link>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(noticia.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-8">
                No hay noticias para mostrar.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
