import Link from "next/link";
import { Button } from "@/components/ui/button";
import EventosTable from "./EventosTable";
import { Suspense } from "react";
import { prisma as db } from "@/lib/db";

// Revalidar los datos en cada visita para asegurar que la información esté fresca
export const revalidate = 0;

async function getEventos() {
  try {
    const eventos = await db.evento.findMany({
      orderBy: {
        fecha: "desc",
      },
    });
    return eventos;
  } catch (error) {
    console.error("Error al obtener eventos de la DB:", error);
    throw new Error("No se pudieron cargar los eventos.");
  }
}

export default async function PanelEventos() {
  const eventos = await getEventos();

  return (
    <div>
      <div className="flex justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Gestión de Eventos
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Cree, edite y elimine eventos.
          </p>
        </div>
        <Button
          asChild
          className="bg-green-600 hover:bg-green-700 flex-shrink-0"
        >
          <Link href="/admin/eventos/nuevo">+ Nuevo Evento</Link>
        </Button>
      </div>

      <Suspense fallback={<p>Cargando eventos...</p>}>
        <EventosTable initialEventos={eventos} />
      </Suspense>
    </div>
  );
}
