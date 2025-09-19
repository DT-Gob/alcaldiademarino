import { Card } from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { type Evento } from "@prisma/client";

async function getEventos() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/eventos`, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("Error al obtener los eventos");
    return [];
  }
  return res.json();
}

export default async function EventsSection() {
  const events: Evento[] = await getEventos();

  return (
    <section className="mb-16">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Próximas Actividades
        </h2>
        <p className="text-gray-600 text-lg">
          Participe en las actividades programadas por el Gobierno Bolivariano
          de Nueva Esparta
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {events.length > 0 ? (
          events.map((event) => (
            <Card key={event.id} className="p-6">
              <div className="flex items-start space-x-4">
                <div className="text-center">
                  <div className={`bg-blue-600 text-white rounded-lg p-3`}>
                    <div className="text-2xl font-bold">
                      {format(new Date(event.fecha), "dd")}
                    </div>
                    <div className="text-xs uppercase">
                      {format(new Date(event.fecha), "MMM", { locale: es })}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{event.titulo}</h3>
                  <p className="text-gray-600 mb-3">{event.descripcion}</p>
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {event.hora}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {event.lugar}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <p className="text-center col-span-full">No hay eventos programados en este momento.</p>
        )}
      </div>
    </section>
  );
}