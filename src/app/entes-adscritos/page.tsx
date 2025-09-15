import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Mail,
  User,
  Anchor,
  Plane,
  GraduationCap,
  Heart,
  Shield,
  Waves,
} from "lucide-react";
import Link from "next/link";

const entesData = [
  {
    title: "Instituto de Puertos de Nueva Esparta",
    badge: "Infraestructura Portuaria",
    director: "Pedro Pérez",
    email: "presidencia@puertosne.gob.ve",
    emailDesc: "Gestión portuaria estadal",
    icon: <Anchor className="w-6 h-6 text-white" />,
    color: "blue",
    services: "Administración portuaria, licencias marítimas, control de embarcaciones, desarrollo de infraestructura portuaria.",
    instagram: "#", // Placeholder URL
  },
  {
    title: "Instituto de Aeronáutica Civil de Nueva Esparta",
    badge: "Transporte Aéreo",
    director: "María González",
    email: "presidencia@aerocivil-ne.gob.ve",
    emailDesc: "Aviación civil estadal",
    icon: <Plane className="w-6 h-6 text-white" />,
    color: "sky",
    services: "Licencias de piloto, registro de aeronaves, control de vuelos regionales, mantenimiento aeroportuario.",
    instagram: "#", // Placeholder URL
  },
  {
    title: "Instituto Universitario de Nueva Esparta",
    badge: "Educación Superior",
    director: "Dr. Carlos Rodríguez",
    email: "rectoria@iune.edu.ve",
    emailDesc: "Educación universitaria",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    color: "green",
    services: "Turismo, Administración, Ingeniería, Ciencias Marinas, Tecnología de Alimentos.",
    instagram: "#", // Placeholder URL
  },
  {
    title: "Instituto de Salud Pública de Nueva Esparta",
    badge: "Salud Estadal",
    director: "Dra. Ana Martínez",
    email: "direccion@salud-ne.gob.ve",
    emailDesc: "Salud pública estadal",
    icon: <Heart className="w-6 h-6 text-white" />,
    color: "red",
    services: "Programas de vacunación, medicina preventiva, epidemiología, salud materno-infantil.",
    // No instagram for this one
  },
  {
    title: "Instituto de Seguridad Ciudadana de Nueva Esparta",
    badge: "Seguridad Pública",
    director: "Cnel. Luis Morales",
    email: "direccion@seguridad-ne.gob.ve",
    emailDesc: "Seguridad ciudadana",
    icon: <Shield className="w-6 h-6 text-white" />,
    color: "purple",
    services: "Patrullaje ciudadano, prevención del delito, seguridad vial, protección turística.",
    instagram: "#", // Placeholder URL
  },
  {
    title: "Instituto de Desarrollo Marítimo y Pesquero",
    badge: "Recursos Marinos",
    director: "Ing. Elena Vargas",
    email: "presidencia@maritimo-ne.gob.ve",
    emailDesc: "Desarrollo pesquero y marítimo",
    icon: <Waves className="w-6 h-6 text-white" />,
    color: "teal",
    services: "Licencias pesqueras, capacitación marítima, desarrollo acuícola, protección ambiental marina.",
    instagram: "#", // Placeholder URL
  },
];

export default function EntesAdscritosPage() {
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
            Entes Adscritos
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Institutos y organismos adscritos al Gobierno Bolivariano de Nueva
            Esparta
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Todos los Entes
          </Button>
          <Button variant="outline">Puertos y Transporte</Button>
          <Button variant="outline">Educación Superior</Button>
          <Button variant="outline">Salud y Bienestar</Button>
          <Button variant="outline">Seguridad</Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {entesData.map((ente, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow flex flex-col">
              <CardHeader className={`bg-${ente.color}-50`}>
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-12 h-12 bg-${ente.color}-600 rounded-full flex items-center justify-center`}
                  >
                    {ente.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{ente.title}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {ente.badge}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 flex-grow flex flex-col">
                <div className="space-y-4 flex-grow">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-semibold">{ente.director}</p>
                      <p className="text-sm text-gray-600">Presidente/Director(a)</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-medium">{ente.email}</p>
                      <p className="text-sm text-gray-600">{ente.emailDesc}</p>
                    </div>
                  </div>

                  {ente.instagram && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Redes Sociales:</h4>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" asChild>
                           <a href={ente.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 p-3 rounded-lg mt-4">
                  <p className="text-sm text-gray-600">
                    <strong>Servicios:</strong> {ente.services}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* General Information */}
        <section className="mt-16 bg-indigo-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Entes Adscritos
          </h3>
          <div className="grid grid-cols-1 gap-8">
            <div className="text-center">
              <h4 className="font-bold text-lg mb-4">Información Adicional</h4>
              <div className="space-y-2 text-gray-700">
                <p>📋 Todos los entes están adscritos al GBNE</p>
                <p>🤝 Coordinación interinstitucional permanente</p>
                <p>📊 Supervisión y evaluación continua</p>
                <p>🌐 Transparencia en la gestión pública</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}