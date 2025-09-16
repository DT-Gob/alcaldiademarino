import Link from "next/link";
import type { Noticia, Usuario } from "@prisma/client";

// Tipo más preciso para la noticia con su autor
type NoticiaConAutor = Noticia & { autor: Usuario };

interface NoticiasRecientesProps {
  noticias: NoticiaConAutor[];
}

export default function NoticiasRelacionadas({ noticias }: NoticiasRecientesProps) {
  if (noticias.length === 0) {
    return null; // No mostrar nada si no hay noticias
  }

  return (
    <section className="mt-16 pt-8 border-t border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Noticias Recientes</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {noticias.map((noticia) => (
          <Link key={noticia.id} href={`/noticias/${noticia.slug}`} className="block group">
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-blue-500 transition-all h-full">
              <p className="text-sm text-blue-600 font-semibold">{noticia.categoria}</p>
              <h3 className="font-bold text-gray-900 mt-1 group-hover:text-blue-700">{noticia.titulo}</h3>
              <p className="text-xs text-gray-500 mt-2">
                {new Date(noticia.fecha).toLocaleDateString("es-VE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "America/Caracas",
                })}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
