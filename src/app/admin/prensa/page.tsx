// src/app/admin/prensa/page.tsx

// src/app/admin/prensa/page.tsx
import Link from "next/link";
import { getAdminNoticias } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import NoticiasTable from "./NoticiasTable";

// Forzar renderizado dinámico para que los searchParams se apliquen en cada visita
export const dynamic = "force-dynamic";

interface PanelPrensaProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function PanelPrensa({ searchParams }: PanelPrensaProps) {
  const query =
    typeof searchParams.query === "string" ? searchParams.query : undefined;

  // Obtenemos las noticias filtradas por la búsqueda (o las 10 más recientes si no hay búsqueda)
  const noticias = await getAdminNoticias(query);

  // Hacemos que los datos sean serializables para el componente de cliente
  const serializableNoticias = noticias.map((noticia) => ({
    ...noticia,
    fecha: noticia.fecha.toISOString(),
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Gestión de Notas de Prensa
          </h1>
          {query && (
            <p className="text-sm text-gray-600 mt-1">
              Mostrando resultados para: <strong>"{query}"</strong>
            </p>
          )}
        </div>
        <Button
          asChild
          className="bg-green-600 hover:bg-green-700 flex-shrink-0"
        >
          <Link href="/admin/prensa/nueva">+ Nueva Nota</Link>
        </Button>
      </div>

      {/* Formulario de Búsqueda */}
      <div className="mb-8">
        <form className="flex items-center gap-2">
          <Input
            type="search"
            name="query"
            placeholder="Buscar por título..."
            className="flex-grow"
            defaultValue={query}
          />
          <Button type="submit">Buscar</Button>
        </form>
      </div>

      {/* La tabla ahora es un componente de cliente que recibe los datos del servidor */}
      <NoticiasTable noticias={serializableNoticias} />
    </div>
  );
}
