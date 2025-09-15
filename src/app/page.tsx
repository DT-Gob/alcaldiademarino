import SubtitleSlider from "./components/layout/SubtitleSlider";
// src/app/page.tsx
import HeroSection from "./components/layout/HeroSection";
import NewsSection from "./components/layout/NewsSection";
import EventsSection from "./components/layout/EventsSection";
import InstitutesSlider from "./components/layout/InstitutesSlider";
import InfoBanner from "./components/layout/InfoBanner";

export default function HomePage() {
  return (
    <>
      {/* Separador blanco bajo el menú */}
      <div className="h-2 w-full bg-white" />

      <HeroSection />

      {/* Separador blanco sobre la franja azul */}
      <div className="h-2 w-full bg-white" />

      {/* Franja Azul con el Título Principal */}
      <div className="bg-gradient-to-r from-[#003780] to-[#0255A5] py-0 px-4 text-center">
        <h1 className="font-kanit-black uppercase text-white text-[clamp(1.125rem,1rem+2vw,2.25rem)]">
          Gobierno Bolivariano de Nueva Esparta
        </h1>
      </div>

      <SubtitleSlider />

      {/* Se reestructura para permitir que el slider sea de ancho completo */}
      <NewsSection />

      <div className="container mx-auto px-4 py-12">
        <EventsSection />
      </div>

      <InstitutesSlider />

      <InfoBanner />
    </>
  );
}
