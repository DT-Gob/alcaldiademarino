import EventoForm from "../../EventoForm";
import { prisma as db } from "@/lib/db";
import { notFound } from "next/navigation";

interface EditEventoPageProps {
  params: {
    id: string;
  };
}

async function getEvento(id: number) {
  const evento = await db.evento.findUnique({
    where: { id },
  });
  return evento;
}

export default async function EditEventoPage({ params }: EditEventoPageProps) {
  const eventoId = parseInt(params.id, 10);
  if (isNaN(eventoId)) {
    return notFound();
  }

  const evento = await getEvento(eventoId);

  if (!evento) {
    return notFound();
  }

  return (
    <div>
      <EventoForm initialData={evento} />
    </div>
  );
}
