// src/app/api/auth/dev-logout/route.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();

  // Eliminar la cookie de autenticación de desarrollador
  cookieStore.delete("dev-auth-token");

  // Crear la URL de redirección a la página de login
  const loginUrl = new URL("/dev-panel/login", request.url);

  // Redirigir al usuario
  return NextResponse.redirect(loginUrl);
}
