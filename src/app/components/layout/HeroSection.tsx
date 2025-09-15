// src/app/components/layout/HeroSection.tsx
import Image from "next/image";

export default function HeroSection() {
  return (
    <header className="relative w-full">
      <Image
        src="/images/hero-bg.jpg"
        alt="Gobierno Bolivariano de Nueva Esparta"
        width={1920}
        height={1080}
        priority
        className="w-full h-auto object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/10" />

      {/* Contenedor para centrar el logo sobre la imagen */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <Image
          src="/images/gbne-logo.png"
          alt="Logo Oficial del Gobierno Bolivariano de Nueva Esparta"
          width={300}
          height={300}
          className="w-32 h-32 sm:w-48 sm:h-48 lg:w-56 lg:h-56 object-contain"
          priority
        />
      </div>
    </header>
  );
}