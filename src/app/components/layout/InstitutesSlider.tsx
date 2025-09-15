// src/app/components/layout/InstitutesSlider.tsx
import Image from "next/image";

const logoFiles = [
  "0 (1).png",
  "0 (2).png",
  "0 (3).png",
  "0 (5).png",
  "0 (6).png",
  "0 (7).png",
  "0 (8).png",
  "0 (9).png",
  "0 (10).png",
  "0 (11).png",
  "0 (12).png",
  "0 (13).png",
  "0 (14).png",
  "0 (15).png",
  "0 (16).png",
  "0 (17).png",
  "0 (18).png",
  "0 (19).png",
  "0 (20).png",
  "0 (21).png",
];

const InstitutesSlider = () => {
  // Duplicamos la lista de logos para crear el efecto de bucle infinito
  const logos = [...logoFiles, ...logoFiles].map((file) => `/images/logos-institutos/${file}`);

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Nuestros Institutos GBNE
        </h2>
        <div className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <ul className="flex w-max animate-infinite-scroll">
            {logos.map((logo, index) => (
              <li key={index} className="flex-shrink-0 mx-8">
                <Image
                  src={logo}
                  alt={`Logo ${index + 1}`}
                  width={150}
                  height={50}
                  className="object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default InstitutesSlider;