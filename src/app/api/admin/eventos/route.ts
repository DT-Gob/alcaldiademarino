import { prisma as db } from "@/lib/db";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { eventoSchema } from "@/lib/validations/evento";
import { z } from "zod";

export async function GET() {
  try {
    const eventos = await db.evento.findMany({
      orderBy: {
        fecha: "desc",
      },
    });
    return NextResponse.json(eventos);
  } catch (error) {
    console.error("[GET_EVENTOS]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await verifyAuth();
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { titulo, descripcion, lugar, fecha, hora } = eventoSchema.parse(body);

    const newEvento = await db.evento.create({
      data: {
        titulo,
        descripcion,
        lugar,
        fecha: new Date(fecha),
        hora,
      },
    });

    return NextResponse.json(newEvento, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Datos de entrada no válidos", errors: error.issues },
        { status: 400 },
      );
    }
    console.error("[POST_EVENTO]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
