// src/app/galerias/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Camera } from 'lucide-react';
import { prisma as db } from '@/lib/db';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

// Revalidar la página cada hora para mostrar nuevos álbumes
export const revalidate = 3600;

type AlbumConMiniatura = {
  id: number;
  titulo: string;
  fecha: Date;
  imagenes: { url: string }[];
  _count: {
    imagenes: number;
  };
};

async function getAlbumsConMiniatura(): Promise<AlbumConMiniatura[]> {
  try {
    const albums = await db.album.findMany({
      orderBy: {
        fecha: 'desc',
      },
      include: {
        _count: {
          select: { imagenes: true },
        },
        imagenes: {
          take: 1, // Solo tomar la primera imagen como miniatura
          select: {
            url: true,
          },
        },
      },
    });
    return albums;
  } catch (error) {
    console.error("Error al obtener los álbumes:", error);
    return [];
  }
}

export default async function GaleriasPage() {
  const albums = await getAlbumsConMiniatura();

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
            Galeria de Actividades GBNE
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Eventos y actividades del Gobierno Bolivariano de Nueva Esparta gracias a la gestión de la Gobernadora Marisel Velasquez.
          </p>
        </div>
      </div>

      {/* Contenido de Galerías */}
      <main className="container mx-auto px-4 py-12">
        {albums.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album) => (
              <Link key={album.id} href={`/galerias/${album.id}`} className="group block">
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-xl">
                  <div className="relative w-full h-48">
                    {album.imagenes.length > 0 ? (
                      <Image
                        src={album.imagenes[0].url}
                        alt={`Miniatura del álbum ${album.titulo}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <Camera className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                  </div>
                  <div className="p-4">
                    <h2 className="text-lg font-bold text-gray-800 mb-2 truncate group-hover:text-blue-600">
                      {album.titulo}
                    </h2>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>
                        {format(new Date(album.fecha), "d 'de' MMMM 'de' yyyy", { locale: es })}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Camera className="w-4 h-4 mr-2" />
                      <span>{album._count.imagenes} fotos</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Camera className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No hay galerías disponibles
            </h2>
            <p className="text-gray-500">
              Próximamente, aquí encontrarás las galerías de fotos.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
