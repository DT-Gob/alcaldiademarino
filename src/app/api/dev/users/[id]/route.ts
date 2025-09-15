// src/app/api/dev/users/[id]/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import * as jose from "jose";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-fallback-secret-for-dev-panel",
);

// --- Función de ayuda para verificar el token de desarrollador ---
async function verifyDevToken() {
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

// --- DELETE: Eliminar un usuario ---
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  if (!(await verifyDevToken())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: "ID de usuario inválido" }, { status: 400 });
  }

  try {
    await prisma.usuario.delete({ where: { id } });
    return NextResponse.json({ message: "Usuario eliminado" }, { status: 200 });
  } catch (error) {
    console.error(`Error al eliminar usuario con id ${id}:`, error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 },
    );
  }
}

// --- PUT: Actualizar la contraseña de un usuario ---
export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  if (!(await verifyDevToken())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: "ID de usuario inválido" }, { status: 400 });
  }

  try {
    const { password } = await request.json();
    if (typeof password !== "string" || password.length < 8) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 8 caracteres" },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.usuario.update({
      where: { id },
      data: { password: hashedPassword },
    });

    return NextResponse.json({ message: "Contraseña actualizada" }, { status: 200 });
  } catch (error) {
    console.error(`Error al actualizar contraseña para usuario con id ${id}:`, error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 },
    );
  }
}
