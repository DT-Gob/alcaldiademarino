"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Tipos
type Usuario = {
  id: number;
  nombre: string;
  email: string;
  rol: string;
};

export default function DevPanelPage() {
  const router = useRouter();
  const [users, setUsers] = useState<Usuario[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // State para el formulario de creación
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  // State para la edición de contraseñas
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch de usuarios
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("/api/dev/users");
        if (!res.ok) throw new Error("No se pudo cargar la lista de usuarios");
        const data = await res.json();
        setUsers(data);
      } catch (err: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // --- MANEJADORES DE ACCIONES ---

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setFormError("");
    try {
      const res = await fetch("/api/dev/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, password }),
      });
      if (res.ok) {
        const newUser = await res.json();
        setUsers([...users, newUser]);
        setNombre("");
        setEmail("");
        setPassword("");
        alert("Usuario creado con éxito");
      } else {
        const data = await res.json();
        setFormError(data.error || "Error al crear el usuario");
      }
    } catch (err) {
      setFormError("Error de conexión.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este usuario? Esta acción es irreversible.")) {
      return;
    }
    try {
      const res = await fetch(`/api/dev/users/${userId}`, { method: "DELETE" });
      if (res.ok) {
        setUsers(users.filter((user) => user.id !== userId));
        alert("Usuario eliminado con éxito");
      } else {
        const data = await res.json();
        alert(data.error || "Error al eliminar el usuario");
      }
    } catch (err) {
      alert("Error de conexión.");
    }
  };

  const handleUpdatePassword = async (userId: number) => {
    if (newPassword.length < 8) {
      alert("La nueva contraseña debe tener al menos 8 caracteres.");
      return;
    }
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/dev/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPassword }),
      });
      if (res.ok) {
        alert("Contraseña actualizada con éxito");
        setEditingUserId(null);
        setNewPassword("");
      } else {
        const data = await res.json();
        alert(data.error || "Error al actualizar la contraseña");
      }
    } catch (err) {
      alert("Error de conexión.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = () => {
    document.cookie = "dev-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/dev-panel/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Panel de Desarrollador</h1>
            <p className="text-gray-500">Gestión de usuarios del sistema</p>
          </div>
          <Button onClick={handleLogout} variant="destructive">Cerrar Sesión</Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna para crear usuario */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Crear Nuevo Usuario</CardTitle>
                <CardDescription>Para el personal de prensa.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateUser}>
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="nombre">Nombre Completo</Label>
                      <Input id="nombre" value={nombre} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNombre(e.target.value)} required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Correo Institucional</Label>
                      <Input id="email" type="email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Contraseña</Label>
                      <Input id="password" type="password" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} required minLength={8} />
                    </div>
                    {formError && <p className="text-sm font-medium text-red-500">{formError}</p>}
                    <Button type="submit" className="w-full" disabled={isCreating}>
                      {isCreating ? "Creando..." : "Crear Usuario"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Columna para listar usuarios */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Usuarios Existentes</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? <p>Cargando...</p> : error ? <p className="text-red-500">{error}</p> : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3">Nombre</th>
                          <th scope="col" className="px-6 py-3">Email</th>
                          <th scope="col" className="px-6 py-3">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user.id} className="bg-white border-b">
                            <td className="px-6 py-4 font-medium text-gray-900">{user.nombre}</td>
                            <td className="px-6 py-4">{user.email}</td>
                            <td className="px-6 py-4 space-y-2">
                              {editingUserId === user.id ? (
                                <div className="flex items-center gap-2">
                                  <Input 
                                    type="password"
                                    placeholder="Nueva contraseña..."
                                    value={newPassword}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewPassword(e.target.value)}
                                    className="max-w-xs"
                                  />
                                  <Button onClick={() => handleUpdatePassword(user.id)} size="sm" disabled={isUpdating}>{isUpdating ? '...': 'Guardar'}</Button>
                                  <Button onClick={() => setEditingUserId(null)} variant="ghost" size="sm">X</Button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <Button onClick={() => { setEditingUserId(user.id); setNewPassword(''); }} size="sm" variant="outline">Actualizar Contraseña</Button>
                                  <Button onClick={() => handleDeleteUser(user.id)} size="sm" variant="destructive">Eliminar</Button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}