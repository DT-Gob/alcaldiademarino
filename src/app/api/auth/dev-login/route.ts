// src/app/api/auth/dev-login/route.ts
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { cookies } from "next/headers";

const DEV_USERNAME = "Admin";
// ¡ADVERTENCIA DE SEGURIDAD! La contraseña está codificada directamente.
// Para un entorno de producción, esto DEBE almacenarse en una variable de entorno.
const DEV_PASSWORD = "GBNEADMIN2425";
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "your-fallback-secret-for-dev-panel");

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (username === DEV_USERNAME && password === DEV_PASSWORD) {
      // Credenciales correctas, crear JWT
      const token = await new SignJWT({ role: "developer", nombre: "Jesus Diaz" })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject("dev-admin")
        .setIssuedAt()
        .setExpirationTime("8h") // El token expira en 8 horas
        .sign(JWT_SECRET);

      // Establecer el token en una cookie segura
      const cookieStore = await cookies();
      cookieStore.set("dev-auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 8, // 8 horas
      });

      return NextResponse.json({ message: "Autenticación exitosa" }, { status: 200 });
    } else {
      // Credenciales incorrectas
      return NextResponse.json(
        { error: "Credenciales incorrectas" },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error("Error en dev-login:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 },
    );
  }
}
