// src/app/galerias/page.tsx
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function GaleriasPage() {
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
            Galerías de Fotos
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            eventos y actividades del Gobierno Bolivariano de Nueva Esparta gracias a la gestión de la Gobernadora Marisel Velasquez
          </p>
        </div>
      </div>

      {/* Contenido de Galerías */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center">
            <p className="text-lg text-gray-600">
                Próximamente, aquí encontrarás las galerías de fotos.
            </p>
        </div>
      </main>
    </div>
  );
}
