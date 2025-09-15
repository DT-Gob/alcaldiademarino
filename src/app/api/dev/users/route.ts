// src/app/api/dev/users/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import * as jose from "jose";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { usuarioSchema } from "@/lib/validations/usuario";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-fallback-secret-for-dev-panel",
);

// --- Función de ayuda para verificar el token de desarrollador ---
async function verifyDevToken(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("dev-auth-token")?.value;
  if (!token) return false;
  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET);
    return payload.role === "developer";
  } catch (e) {
    return false;
  }
}

// --- GET: Obtener todos los usuarios ---
export async function GET(request: Request) {
  if (!(await verifyDevToken(request))) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const users = await prisma.usuario.findMany({
      // Seleccionar campos específicos para no exponer la contraseña
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
      },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 },
    );
  }
}

// --- POST: Crear un nuevo usuario ---
export async function POST(request: Request) {
  if (!(await verifyDevToken(request))) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const json = await request.json();
    const parsed = usuarioSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos de entrada inválidos", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    const { nombre, email, password } = parsed.data;

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear el usuario en la base de datos
    const newUser = await prisma.usuario.create({
      data: {
        nombre,
        email,
        password: hashedPassword,
        rol: "admin", // Por defecto, los usuarios creados son para prensa (rol admin)
      },
    });

    // No devolver la contraseña hasheada
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json(userWithoutPassword, { status: 201 });
  } catch (error: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
    // Manejar error de email duplicado
    if (error.code === "P2002" && error.meta?.target?.includes("email")) {
      return NextResponse.json(
        { error: "Ya existe un usuario con este correo electrónico" },
        { status: 409 }, // Conflict
      );
    }

    console.error("Error al crear usuario:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 },
    );
  }
}