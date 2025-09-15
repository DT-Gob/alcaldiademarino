// src/app/api/auth/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  try {
    // La forma estándar de eliminar una cookie es establecer su fecha de expiración en el pasado.
    const cookieStore = await cookies();
    cookieStore.set("auth_token", "", { 
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      expires: new Date(0) 
    });

    return NextResponse.json({ message: "Sesión cerrada exitosamente" });
  } catch (error) {
    console.error("Error en logout:", error);
    return NextResponse.json(
      { error: "Error interno del servidor al cerrar sesión" },
      { status: 500 },
    );
  }
}