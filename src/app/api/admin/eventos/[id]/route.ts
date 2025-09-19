import { prisma as db } from "@/lib/db";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { eventoSchema } from "@/lib/validations/evento";
import { z } from "zod";

// Obtener un evento por ID
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const evento = await db.evento.findUnique({
      where: { id: parseInt(params.id, 10) },
    });

    if (!evento) {
      return NextResponse.json(
        { message: "Evento no encontrado" },
        { status: 404 },
      );
    }

    return NextResponse.json(evento);
  } catch (error) {
    console.error("[GET_EVENTO_BY_ID]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// Eliminar un evento
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const eventoId = parseInt(params.id, 10);

    await db.evento.delete({
      where: { id: eventoId },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[DELETE_EVENTO]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// Actualizar un evento
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { titulo, descripcion, lugar, fecha, hora } = eventoSchema.parse(body);
    const eventoId = parseInt(params.id, 10);

    const updatedEvento = await db.evento.update({
      where: { id: eventoId },
      data: {
        titulo,
        descripcion,
        lugar,
        fecha: new Date(fecha),
        hora,
      },
    });

    return NextResponse.json(updatedEvento);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Datos de entrada no válidos", errors: error.issues },
        { status: 400 },
      );
    }
    console.error("[PUT_EVENTO]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
