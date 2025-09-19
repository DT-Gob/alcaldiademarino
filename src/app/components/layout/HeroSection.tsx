// src/app/components/layout/HeroSection.tsx
import Image from "next/image";

export default function HeroSection() {
  return (
    <header className="relative w-full">
      <Image
        src="/images/hero-bg.jpg"
        alt="Alcaldía de Mariño"
        width={1920}
        height={1080}
        priority
        className="w-full h-auto object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenedor para centrar el logo sobre la imagen */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <Image
          src="/images/logo_principal.png"
          alt="Logo Oficial de la Alcaldía de Mariño"
          width={300}
          height={300}
          className="w-24 h-24 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-contain"
          priority
        />
      </div>
    </header>
  );
}