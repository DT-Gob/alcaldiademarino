// src/app/admin/layout.tsx (Server Component)
import { cookies } from "next/headers";
import * as jose from "jose";
import AdminClientLayout from "./AdminClientLayout"; // Importamos el layout de cliente

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-fallback-secret-for-press-panel",
);

// Función del lado del servidor para obtener el nombre del usuario desde el token
async function getUserNameFromToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get("auth_token");
  if (!tokenCookie) {
    return null;
  }

  try {
    const { payload } = await jose.jwtVerify(tokenCookie.value, JWT_SECRET);
    // Asegurarnos de que el nombre existe en el payload y es un string
    if (typeof payload.nombre === "string") {
      return payload.nombre;
    }
    return null;
  } catch (error) {
    console.error("Fallo al verificar el token de admin:", error);
    return null;
  }
}

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Obtenemos el nombre del usuario en el servidor
  const userName = await getUserNameFromToken();

  // Renderizamos el layout de cliente, pasándole el nombre del usuario como prop
  return (
    <AdminClientLayout userName={userName}>
      {children}
    </AdminClientLayout>
  );
}