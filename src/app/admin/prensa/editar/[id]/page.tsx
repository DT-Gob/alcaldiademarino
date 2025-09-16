// src/app/admin/prensa/editar/[id]/page.tsx
import { getNoticiaById } from "@/lib/db";
import EditarNoticiaForm from "../../EditarNoticiaForm";

export default async function EditarNotaPage({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id: idString } = await params;
  const id = Number(idString);

  if (isNaN(id)) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">ID de noticia no válido.</p>
      </div>
    );
  }

  const noticia = await getNoticiaById(id);

  if (!noticia) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">
          No se encontró la noticia con el ID {id}.
        </p>
      </div>
    );
  }

  const serializableNoticia = {
    ...noticia,
    fecha: noticia.fecha.toISOString(),
  };

  return <EditarNoticiaForm noticia={serializableNoticia} />;
}
