import type { Metadata } from "next";
import { getNoticias, getNoticiasCount } from "@/lib/db";
import NewsCard from "@/components/ui/NewsCard";
import { getCardAttributes } from "@/lib/utils";
import PaginationControls from "@/components/ui/PaginationControls";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: "Noticias Oficiales | GBNE",
  description:
    "Manténgase informado sobre las últimas actividades y anuncios del Gobierno Bolivariano de Nueva Esparta.",
};

const ITEMS_PER_PAGE = 9;

export default async function NoticiasPage({
  searchParams,
}: { searchParams?: { [key: string]: string | string[] | undefined } }) {
  const currentPage = Number(searchParams?.page) || 1;

  const totalNoticias = await getNoticiasCount();
  const totalPages = Math.ceil(totalNoticias / ITEMS_PER_PAGE);
  const noticias = await getNoticias(currentPage, ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#0255A5] to-[#003780] text-white py-10">
        <div className="container mx-auto px-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center text-blue-200 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Noticias Oficiales
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Manténgase informado sobre las últimas actividades del Gobierno
            Bolivariano de Nueva Esparta
          </p>
        </div>
      </div>

      {/* Contenido de Noticias */}
      <main className="container mx-auto px-4 py-12">
        {noticias.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {noticias.map((noticia) => {
              const { icon: IconComponent, gradient } = getCardAttributes(
                noticia.categoria,
                noticia.destacada,
              );
              return (
                <NewsCard
                  key={noticia.id}
                  href={`/noticias/${noticia.slug}`}
                  category={noticia.categoria}
                  title={noticia.titulo}
                  description={noticia.descripcion}
                  date={new Date(noticia.fecha).toLocaleDateString("es-VE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "America/Caracas", // Forzar zona horaria de Venezuela
                  })}
                  author={`${noticia.autor} | Fotógrafo: ${noticia.fotografo}`}
                  icon={<IconComponent className="w-16 h-16" />}
                  gradient={gradient}
                  imageUrl={noticia.imagen_url}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No hay noticias disponibles
            </h2>
            <p className="text-gray-500">
              Por favor, inténtelo de nuevo más tarde.
            </p>
          </div>
        )}

        {totalPages > 1 && (
          <PaginationControls totalPages={totalPages} basePath="/noticias" />
        )}
      </main>
    </div>
  );
}
