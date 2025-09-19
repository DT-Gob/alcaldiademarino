// src/app/admin/AdminClientLayout.tsx
"use client";

import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Users } from "lucide-react";

export default function AdminClientLayout({
  children,
  userName,
}: {
  children: React.ReactNode;
  userName: string | null;
}) {
  const router = useRouter();

  const handleLogout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (error) {
      console.error("Error al intentar cerrar la sesión:", error);
    } finally {
      window.location.href = "/admin";
    }
  }, []);

  useEffect(() => {
    let inactivityTimer: NodeJS.Timeout;
    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => { handleLogout(); }, 10 * 60 * 1000);
    };
    const handleActivity = () => resetTimer();
    window.addEventListener("mousemove", handleActivity);
    window.addEventListener("keydown", handleActivity);
    window.addEventListener("click", handleActivity);
    window.addEventListener("scroll", handleActivity);
    resetTimer();
    return () => {
      clearTimeout(inactivityTimer);
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("click", handleActivity);
      window.removeEventListener("scroll", handleActivity);
    };
  }, [handleLogout]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm h-16 flex items-center px-6 justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 relative">
            <Image src="/images/gbne-logo.png" alt="Logo GBNE" fill className="object-contain" />
          </div>
          <h1 className="text-lg font-semibold text-gray-800">Panel Administrativo</h1>
          <div className="border-l h-6 border-gray-300" />
          {userName && (
            <span className="flex items-center space-x-2 text-base font-bold text-gray-800">
              <Users className="w-4 h-4" />
              <span>Bienvenido, {userName}</span>
            </span>
          )}
        </div>
        <div className="flex items-center space-x-6">
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-white min-h-[calc(100vh-4rem)] shadow-sm">
          <nav className="mt-8 px-4 space-y-2">
            <Link href="/admin/prensa" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              📰 Panel de Prensa
            </Link>
             <Link href="/admin/galeria" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              🖼️ Panel de Galeria
            </Link>
            <Link href="/admin/eventos" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              🗓️ Panel de Eventos
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
