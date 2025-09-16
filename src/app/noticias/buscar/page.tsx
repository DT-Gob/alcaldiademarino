"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Noticia, Usuario } from '@prisma/client';
import NewsCard from '@/components/ui/NewsCard';
import { getCardAttributes } from '@/lib/utils';

// Definir un tipo que incluya la relación con el autor
type NoticiaConAutor = Noticia & { autor: Usuario };

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [noticias, setNoticias] = useState<NoticiaConAutor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      setLoading(true);
      fetch(`/api/noticias/buscar?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => {
          setNoticias(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching search results:", err);
          setLoading(false);
        });
    } else {
      setNoticias([]);
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#0255A5] to-[#003780] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Resultados de Búsqueda
          </h1>
          {query && (
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Mostrando resultados para: "{query}"
            </p>
          )}
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="text-center">
            <p className="text-lg text-gray-600">Buscando...</p>
          </div>
        ) : noticias.length > 0 ? (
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
                  })}
                  author={`${noticia.autor.nombre} | Fotógrafo: ${noticia.fotografo}`}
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
              No se encontraron noticias
            </h2>
            <p className="text-gray-500">
              Intente con otro término de búsqueda.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <SearchResults />
        </Suspense>
    )
}
