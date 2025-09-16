
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAlbumById } from '@/lib/db';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

type PageProps = {
  params: {
    id: string;
  };
};

// Revalidar la página cada hora
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps) {
  const albumId = parseInt(params.id, 10);
  if (isNaN(albumId)) {
    return { title: 'Álbum no válido' };
  }
  const album = await getAlbumById(albumId);

  if (!album) {
    return { title: 'Álbum no encontrado' };
  }

  return {
    title: `Galería: ${album.titulo}`,
    description: `Fotos del evento ${album.titulo} en ${album.lugar}.`,
  };
}

export default async function AlbumDetallePage({ params }: PageProps) {
  const albumId = parseInt(params.id, 10);

  if (isNaN(albumId)) {
    notFound();
  }

  const album = await getAlbumById(albumId);

  if (!album) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <main className="container mx-auto px-4 py-12">
        {/* Header del Álbum */}
        <div className="mb-10">
          <Link
            href="/galerias"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a todas las galerías
          </Link>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">{album.titulo}</h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-600">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>{format(new Date(album.fecha), "d 'de' MMMM 'de' yyyy", { locale: es })}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              <span>{album.lugar}</span>
            </div>
          </div>
        </div>

        {/* Grid de Imágenes */}
        {album.imagenes.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {album.imagenes.map((imagen) => (
              <div key={imagen.id} className="group relative aspect-square w-full h-full overflow-hidden rounded-lg shadow-md">
                <Image
                  src={imagen.url}
                  alt={`Foto del álbum ${album.titulo}`}
                  fill
                  className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">Este álbum aún no tiene imágenes.</p>
          </div>
        )}
      </main>
    </div>
  );
}
