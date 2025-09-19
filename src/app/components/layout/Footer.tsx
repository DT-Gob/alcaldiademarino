// src/app/components/layout/Footer.tsx
import Link from "next/link";
import Image from "next/image"; // ← Importa Image
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        {/* Official Logos Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-8 border-b border-gray-700">
          {/* Logo Oficial Alcalde */}
          <div className="flex items-center mb-6 md:mb-0">
            <Image
              src="/images/logo_alcaldia.png"
              alt="Eneas Gonzalez, Alcalde del Municipio Mariño"
              width={150}
              height={150}
              className="rounded-lg object-contain"
            />
          </div>

          

          {/* Logo Fuerza */}
          <div className="flex items-center">
            <Image
              src="/logo_fuerza.png"
              alt="Logo Fuerza"
              width={150}
              height={150}
              className="rounded-lg object-contain"
            />
          </div>

          
        </div>

        {/* Footer Content */}
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="w-full flex justify-center mb-4">
                <Image
                  src="/escudo_marino.png"
                  alt="Escudo de Armas del Municipio Mariño"
                  width={150}
                  height={150}
                  className="object-contain"
                />
            </div>
            <h3 className="text-lg font-bold mb-4 text-center">
              Alcaldía del Municipio Mariño
            </h3>
            <p className="text-gray-300 text-sm text-center">
              Trabajando por el desarrollo integral del Municipio Mariño y
              el bienestar de todos los mariñenses.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a
                  href="https://www.patria.org.ve/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Patria
                </a>
              </li>
              <li>
                <a
                  href="https://www.cfg.gob.ve/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Consejo Federal de Gobierno
                </a>
              </li>
              <li>
                <a
                  href="https://www.presidencia.gob.ve/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Despacho de la Presidencia
                </a>
              </li>
              <li>
                <a
                  href="https://venapp.com/auth/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  VENAPP
                </a>
              </li>
              <li>
                <a
                  href="https://www.comunas.gob.ve/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Comunas y Movimientos Sociales
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Información</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/transparencia" className="hover:text-white">
                  Transparencia
                </Link>
              </li>
              <li>
                <Link href="/normativas" className="hover:text-white">
                  Normativas
                </Link>
              </li>
              <li>
                <Link href="/presupuesto" className="hover:text-white">
                  Presupuesto Estadal
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p>Sede de la Alcaldía</p>
              <p>Av. Terranova C/C San Rafael, C.C. Bella Vista. Porlamar – Nueva Esparta</p>
            </div>
          </div>
        </div>
        <Separator className="my-8 bg-gray-700" />
        <div className="text-center text-sm text-gray-400">
          <p>
            &copy; 2025 Desarrollado por la Dirección de Tecnología de la Alcaldía de Mariño.
          </p>
        </div>
      </div>
    </footer>
  );
}
