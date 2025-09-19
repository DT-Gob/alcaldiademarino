// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import * as jose from "jose";

// Se usa el mismo secreto para ambos tokens, pero con diferente contenido y nombre de cookie.
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-fallback-secret-for-press-panel",
);

// --- Verificador de Token para Admin (Prensa) ---
const verifyAdminToken = async (token: string | undefined) => {
  if (!token) return null;
  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET, {
      algorithms: ["HS256"],
    });
    // Asegurarse de que es un token de admin
    return payload.role === "admin" ? payload : null;
  } catch (error) {
    return null;
  }
};

// --- Verificador de Token para Desarrollador ---
const verifyDevToken = async (token: string | undefined) => {
  if (!token) return null;
  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET, {
      algorithms: ["HS256"],
    });
    // Asegurarse de que es un token de dev
    return payload.role === "developer" ? payload : null;
  } catch (error) {
    return null;
  }
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- Lógica para el Panel de Desarrollador ---
  if (pathname.startsWith("/dev-panel")) {
    const devToken = request.cookies.get("dev-auth-token")?.value;
    const isDevAuthenticated = await verifyDevToken(devToken);
    const isDevLoginPage = pathname.startsWith("/dev-panel/login");

    if (isDevAuthenticated && isDevLoginPage) {
      return NextResponse.redirect(new URL("/dev-panel", request.url));
    }

    if (!isDevAuthenticated && !isDevLoginPage) {
      return NextResponse.redirect(new URL("/dev-panel/login", request.url));
    }

    return NextResponse.next();
  }

  // --- Lógica para el Panel de Admin (Prensa) ---
  if (pathname.startsWith("/admin")) {
    const adminToken = request.cookies.get("auth_token")?.value;
    const isAdminAuthenticated = await verifyAdminToken(adminToken);
    const isAdminLoginPage = pathname === "/admin" || pathname === "/admin/";

    // Si el usuario está autenticado y visita la página de login, redirigir al panel.
    if (isAdminAuthenticated && isAdminLoginPage) {
      return NextResponse.redirect(new URL("/admin/prensa", request.url));
    }

    // Si el usuario no está autenticado y intenta acceder a una página protegida, redirigir a login.
    if (!isAdminAuthenticated && !isAdminLoginPage) {
      const loginUrl = new URL("/admin", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dev-panel/:path*"],
};