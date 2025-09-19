import { prisma as db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const eventos = await db.evento.findMany({
      orderBy: {
        fecha: "asc",
      },
      take: 4, // Get the next 4 events
    });
    return NextResponse.json(eventos);
  } catch (error) {
    console.error("[GET_PUBLIC_EVENTOS]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
