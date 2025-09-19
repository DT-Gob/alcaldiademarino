"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { type Evento } from "@prisma/client";
import { eventoSchema } from "@/lib/validations/evento";
import { z } from "zod";

interface EventoFormProps {
  initialData?: Evento | null;
}

export default function EventoForm({ initialData }: EventoFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    titulo: initialData?.titulo || "",
    descripcion: initialData?.descripcion || "",
    lugar: initialData?.lugar || "",
    fecha: initialData?.fecha ? new Date(initialData.fecha).toISOString().split('T')[0] : "",
    hora: initialData?.hora || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const validatedData = eventoSchema.parse(formData);

      const response = await fetch(
        initialData
          ? `/api/admin/eventos/${initialData.id}`
          : "/api/admin/eventos",
        {
          method: initialData ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(validatedData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Error al ${initialData ? 'actualizar' : 'crear'} el evento.`);
      }

      alert(`Evento ${initialData ? 'actualizado' : 'creado'} con éxito!`);
      router.push("/admin/eventos");
      router.refresh();
    } catch (err) {
        if (err instanceof z.ZodError) {
            const formattedErrors = err.issues.map(e => `${e.path.join('.')}: ${e.message}`).join('\n');
            setError(`Error de validación:\n${formattedErrors}`);
        } else if (err instanceof Error) {
            setError(err.message);
        } else {
            setError("Ocurrió un error desconocido.");
        }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? "Editar Evento" : "Nuevo Evento"}</CardTitle>
        <CardDescription>
          Complete los detalles del evento.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 whitespace-pre-wrap">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título del Evento</Label>
              <Input id="titulo" name="titulo" placeholder="Ej: Sesión Solemne" required value={formData.titulo} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea id="descripcion" name="descripcion" placeholder="Describa el evento..." required value={formData.descripcion} onChange={handleChange} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="lugar">Lugar</Label>
                <Input id="lugar" name="lugar" placeholder="Ej: La Asunción" required value={formData.lugar} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input id="fecha" name="fecha" type="date" required value={formData.fecha} onChange={handleChange} />
              </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="hora">Hora (formato 12 horas, ej: 05:30 PM)</Label>
                <Input id="hora" name="hora" placeholder="05:30 PM" required value={formData.hora} onChange={handleChange} />
              </div>

            <div className="flex justify-end space-x-4 pt-6">
              <Button variant="outline" asChild type="button">
                <Link href="/admin/eventos">Cancelar</Link>
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                {isSubmitting ? (initialData ? "Actualizando..." : "Creando...") : (initialData ? "Actualizar Evento" : "Crear Evento")}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
