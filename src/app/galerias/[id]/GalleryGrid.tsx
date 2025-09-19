"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImagenGaleria {
  id: number;
  url: string;
}

interface GalleryGridProps {
  imagenes: ImagenGaleria[];
}

export default function GalleryGrid({ imagenes }: GalleryGridProps) {
  const [isSlideshowOpen, setIsSlideshowOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const openSlideshow = (index: number) => {
    setSelectedImageIndex(index);
    setIsSlideshowOpen(true);
  };

  const closeSlideshow = () => {
    setIsSlideshowOpen(false);
  };

  const goToNext = useCallback(() => {
    setSelectedImageIndex((prevIndex) => (prevIndex + 1) % imagenes.length);
  }, [imagenes.length]);

  const goToPrevious = useCallback(() => {
    setSelectedImageIndex((prevIndex) => (prevIndex - 1 + imagenes.length) % imagenes.length);
  }, [imagenes.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isSlideshowOpen) return;
      if (e.key === 'Escape') closeSlideshow();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrevious();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSlideshowOpen, goToNext, goToPrevious]);

  return (
    <div>
      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {imagenes.map((imagen, index) => (
          <div
            key={imagen.id}
            className="group relative aspect-square w-full h-full overflow-hidden rounded-lg shadow-md cursor-pointer"
            onClick={() => openSlideshow(index)}
          >
            <Image
              src={imagen.url}
              alt={`Foto de la galería`}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
          </div>
        ))}
      </div>

      {/* Slideshow Modal */}
      {isSlideshowOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in-0">
          {/* Close Button */}
          <button
            onClick={closeSlideshow}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-opacity z-50"
            aria-label="Cerrar slideshow"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 md:left-10 text-white/80 hover:text-white transition-opacity z-50 p-2 bg-black/20 rounded-full"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Image Container */}
          <div className="relative w-full h-full max-w-4xl max-h-[80vh]">
            <Image
              src={imagenes[selectedImageIndex].url}
              alt="Imagen de la galería en tamaño completo"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 md:right-10 text-white/80 hover:text-white transition-opacity z-50 p-2 bg-black/20 rounded-full"
            aria-label="Siguiente imagen"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </div>
  );
}