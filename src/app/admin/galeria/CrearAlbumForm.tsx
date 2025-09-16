// src/app/admin/galeria/CrearAlbumForm.tsx
"use client";

import { useState } from "react";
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
import Link from "next/link";

type UploadStatus = "pending" | "uploading" | "success" | "error";

export default function CrearAlbumForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  // State para los campos del formulario
  const [titulo, setTitulo] = useState("");
  const [lugar, setLugar] = useState("");
  const [fecha, setFecha] = useState("");

  // Estados para el progreso
  const [uploadStatus, setUploadStatus] = useState<Record<string, UploadStatus>>({});
  const [fileProgress, setFileProgress] = useState<Record<string, number>>({});
  const [overallProgress, setOverallProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(newFiles);
      
      const initialStatus: Record<string, UploadStatus> = {};
      const initialProgress: Record<string, number> = {};
      newFiles.forEach(file => {
        initialStatus[file.name] = "pending";
        initialProgress[file.name] = 0;
      });
      setUploadStatus(initialStatus);
      setFileProgress(initialProgress);
      setOverallProgress(0);
    }
  };

  const uploadFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();
      formData.append("file", file);

      xhr.open("POST", "/api/upload", true);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          setFileProgress(prev => ({ ...prev, [file.name]: percentComplete }));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const response = JSON.parse(xhr.responseText);
          resolve(response.url);
        } else {
          reject(new Error(`Error en la subida: ${xhr.statusText}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Error de red durante la subida."));
      };

      xhr.send(formData);
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (files.length === 0) {
      setError("Debe seleccionar al menos una imagen.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    const imageUrls: { url: string }[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        setUploadStatus(prev => ({ ...prev, [file.name]: "uploading" }));
        const url = await uploadFile(file);
        imageUrls.push({ url });
        setUploadStatus(prev => ({ ...prev, [file.name]: "success" }));
        setFileProgress(prev => ({ ...prev, [file.name]: 100 }));
        const newOverallProgress = ((i + 1) / files.length) * 100;
        setOverallProgress(newOverallProgress);
      } catch (err) {
        setUploadStatus(prev => ({ ...prev, [file.name]: "error" }));
        setError(`Error al subir el archivo: ${file.name}`);
        setIsSubmitting(false);
        return;
      }
    }

    // src/app/admin/galeria/CrearAlbumForm.tsx
"use client";

import { useState } from "react";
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
import Link from "next/link";

type UploadStatus = "pending" | "uploading" | "success" | "error";

export default function CrearAlbumForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  // State para los campos del formulario
  const [titulo, setTitulo] = useState("");
  const [lugar, setLugar] = useState("");
  const [fecha, setFecha] = useState("");

  // Estados para el progreso
  const [uploadStatus, setUploadStatus] = useState<Record<string, UploadStatus>>({});
  const [fileProgress, setFileProgress] = useState<Record<string, number>>({});
  const [overallProgress, setOverallProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(newFiles);
      
      const initialStatus: Record<string, UploadStatus> = {};
      const initialProgress: Record<string, number> = {};
      newFiles.forEach(file => {
        initialStatus[file.name] = "pending";
        initialProgress[file.name] = 0;
      });
      setUploadStatus(initialStatus);
      setFileProgress(initialProgress);
      setOverallProgress(0);
    }
  };

  const uploadFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();
      formData.append("file", file);

      xhr.open("POST", "/api/upload", true);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          setFileProgress(prev => ({ ...prev, [file.name]: percentComplete }));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const response = JSON.parse(xhr.responseText);
          resolve(response.url);
        } else {
          reject(new Error(`Error en la subida: ${xhr.statusText}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Error de red durante la subida."));
      };

      xhr.send(formData);
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (files.length === 0) {
      setError("Debe seleccionar al menos una imagen.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    const imageUrls: { url: string }[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        setUploadStatus(prev => ({ ...prev, [file.name]: "uploading" }));
        const url = await uploadFile(file);
        imageUrls.push({ url });
        setUploadStatus(prev => ({ ...prev, [file.name]: "success" }));
        setFileProgress(prev => ({ ...prev, [file.name]: 100 }));
        const newOverallProgress = ((i + 1) / files.length) * 100;
        setOverallProgress(newOverallProgress);
      } catch (err) {
        setUploadStatus(prev => ({ ...prev, [file.name]: "error" }));
        setError(`Error al subir el archivo: ${file.name}`);
        setIsSubmitting(false);
        return;
      }
    }

    // src/app/admin/galeria/CrearAlbumForm.tsx
"use client";

import { useState } from "react";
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
import Link from "next/link";

type UploadStatus = "pending" | "uploading" | "success" | "error";

export default function CrearAlbumForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  // State para los campos del formulario
  const [titulo, setTitulo] = useState("");
  const [lugar, setLugar] = useState("");
  const [fecha, setFecha] = useState("");

  // Estados para el progreso
  const [uploadStatus, setUploadStatus] = useState<Record<string, UploadStatus>>({});
  const [fileProgress, setFileProgress] = useState<Record<string, number>>({});
  const [overallProgress, setOverallProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(newFiles);
      
      const initialStatus: Record<string, UploadStatus> = {};
      const initialProgress: Record<string, number> = {};
      newFiles.forEach(file => {
        initialStatus[file.name] = "pending";
        initialProgress[file.name] = 0;
      });
      setUploadStatus(initialStatus);
      setFileProgress(initialProgress);
      setOverallProgress(0);
    }
  };

  const uploadFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();
      formData.append("file", file);

      xhr.open("POST", "/api/upload", true);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          setFileProgress(prev => ({ ...prev, [file.name]: percentComplete }));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const response = JSON.parse(xhr.responseText);
          resolve(response.url);
        } else {
          reject(new Error(`Error en la subida: ${xhr.statusText}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Error de red durante la subida."));
      };

      xhr.send(formData);
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (files.length === 0) {
      setError("Debe seleccionar al menos una imagen.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    const imageUrls: { url: string }[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        setUploadStatus(prev => ({ ...prev, [file.name]: "uploading" }));
        const url = await uploadFile(file);
        imageUrls.push({ url });
        setUploadStatus(prev => ({ ...prev, [file.name]: "success" }));
        setFileProgress(prev => ({ ...prev, [file.name]: 100 }));
        const newOverallProgress = ((i + 1) / files.length) * 100;
        setOverallProgress(newOverallProgress);
      } catch (err) {
        setUploadStatus(prev => ({ ...prev, [file.name]: "error" }));
        setError(`Error al subir el archivo: ${file.name}`);
        setIsSubmitting(false);
        return;
      }
    }

    // src/app/admin/galeria/CrearAlbumForm.tsx
"use client";

import { useState } from "react";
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
import Link from "next/link";

type UploadStatus = "pending" | "uploading" | "success" | "error";

export default function CrearAlbumForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  // State para los campos del formulario
  const [titulo, setTitulo] = useState("");
  const [lugar, setLugar] = useState("");
  const [fecha, setFecha] = useState("");

  // Estados para el progreso
  const [uploadStatus, setUploadStatus] = useState<Record<string, UploadStatus>>({});
  const [fileProgress, setFileProgress] = useState<Record<string, number>>({});
  const [overallProgress, setOverallProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(newFiles);
      
      const initialStatus: Record<string, UploadStatus> = {};
      const initialProgress: Record<string, number> = {};
      newFiles.forEach(file => {
        initialStatus[file.name] = "pending";
        initialProgress[file.name] = 0;
      });
      setUploadStatus(initialStatus);
      setFileProgress(initialProgress);
      setOverallProgress(0);
    }
  };

  const uploadFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();
      formData.append("file", file);

      xhr.open("POST", "/api/upload", true);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          setFileProgress(prev => ({ ...prev, [file.name]: percentComplete }));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const response = JSON.parse(xhr.responseText);
          resolve(response.url);
        } else {
          reject(new Error(`Error en la subida: ${xhr.statusText}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Error de red durante la subida."));
      };

      xhr.send(formData);
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (files.length === 0) {
      setError("Debe seleccionar al menos una imagen.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    const imageUrls: { url: string }[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        setUploadStatus(prev => ({ ...prev, [file.name]: "uploading" }));
        const url = await uploadFile(file);
        imageUrls.push({ url });
        setUploadStatus(prev => ({ ...prev, [file.name]: "success" }));
        setFileProgress(prev => ({ ...prev, [file.name]: 100 }));
        const newOverallProgress = ((i + 1) / files.length) * 100;
        setOverallProgress(newOverallProgress);
      } catch (err) {
        setUploadStatus(prev => ({ ...prev, [file.name]: "error" }));
        setError(`Error al subir el archivo: ${file.name}`);
        setIsSubmitting(false);
        return;
      }
    }

    const albumData = {
      titulo,
      lugar,
      fecha,
      imagenes: imageUrls,
    };

    try {
      const albumRes = await fetch("/api/admin/albumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(albumData),
      });

      if (!albumRes.ok) {
        const errorData = await albumRes.json();
        throw new Error(errorData.message || "Error al crear el álbum.");
      }

      alert("Álbum creado con éxito!");
      router.push("/admin/galeria");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Nuevo Álbum de Fotos</CardTitle>
        <CardDescription>
          Complete los detalles y suba las imágenes para el nuevo álbum.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título del Álbum</Label>
              <Input id="titulo" name="titulo" placeholder="Ej: Entrega de ayudas técnicas en García" required value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="lugar">Lugar</Label>
                <Input id="lugar" name="lugar" placeholder="Ej: Tacarigua" required value={lugar} onChange={(e) => setLugar(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input id="fecha" name="fecha" type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imagenes">Imágenes</Label>
              <Input id="imagenes" name="imagenes" type="file" multiple required onChange={handleFileChange} disabled={isSubmitting}
                accept="image/jpeg, image/png"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="text-xs text-gray-500">
                Solo se permiten imágenes JPG o PNG. Tamaño máximo por archivo: 5MB.
              </p>
            </div>

            {isSubmitting && (
              <div className="space-y-4">
                <h4 className="font-semibold">Progreso de Subida</h4>
                <div>
                  <Label>Progreso Total</Label>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${overallProgress}%` }}></div>
                  </div>
                  <p className="text-sm text-right">{Math.round(overallProgress)}%</p>
                </div>
              </div>
            )}

            {files.length > 0 && (
              <div className="border rounded-lg p-4 space-y-2">
                <h4 className="font-semibold mb-2">Imágenes seleccionadas:</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  {files.map((file) => (
                    <li key={file.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span>{file.name}</span>
                        <span className="font-mono text-xs ml-4">
                          {uploadStatus[file.name] === "pending" && "Pendiente"}
                          {uploadStatus[file.name] === "uploading" && `Subiendo... ${fileProgress[file.name] || 0}%`}
                          {uploadStatus[file.name] === "success" && "Listo ✔️"}
                          {uploadStatus[file.name] === "error" && "Error ❌"}
                        </span>
                      </div>
                      {isSubmitting && uploadStatus[file.name] === 'uploading' && (
                         <div className="w-full bg-gray-200 rounded-full h-1.5">
                           <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${fileProgress[file.name] || 0}%` }}></div>
                         </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-end space-x-4 pt-6">
              <Button variant="outline" asChild type="button">
                <Link href="/admin/galeria">Cancelar</Link>
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                {isSubmitting ? "Creando álbum..." : "Crear Álbum"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}


    try {
      const albumRes = await fetch("/api/admin/albumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(albumData),
      });

      if (!albumRes.ok) {
        const errorData = await albumRes.json();
        throw new Error(errorData.message || "Error al crear el álbum.");
      }

      alert("Álbum creado con éxito!");
      router.push("/admin/galeria");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Nuevo Álbum de Fotos</CardTitle>
        <CardDescription>
          Complete los detalles y suba las imágenes para el nuevo álbum.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título del Álbum</Label>
              <Input id="titulo" name="titulo" placeholder="Ej: Entrega de ayudas técnicas en García" required value={titulo} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitulo(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="lugar">Lugar</Label>
                <Input id="lugar" name="lugar" placeholder="Ej: Tacarigua" required value={lugar} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLugar(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input id="fecha" name="fecha" type="date" required value={fecha} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFecha(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imagenes">Imágenes</Label>
              <Input id="imagenes" name="imagenes" type="file" multiple required onChange={handleFileChange} disabled={isSubmitting}
                accept="image/jpeg, image/png"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="text-xs text-gray-500">
                Solo se permiten imágenes JPG o PNG. Tamaño máximo por archivo: 5MB.
              </p>
            </div>

            {isSubmitting && (
              <div className="space-y-4">
                <h4 className="font-semibold">Progreso de Subida</h4>
                <div>
                  <Label htmlFor="overall-progress">Progreso Total</Label>
                  <div id="overall-progress" className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${overallProgress}%` }}></div>
                  </div>
                  <p className="text-sm text-right">{Math.round(overallProgress)}%</p>
                </div>
              </div>
            )}

            {files.length > 0 && (
              <div className="border rounded-lg p-4 space-y-2">
                <h4 className="font-semibold mb-2">Imágenes seleccionadas:</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  {files.map((file) => (
                    <li key={file.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span>{file.name}</span>
                        <span className="font-mono text-xs ml-4">
                          {uploadStatus[file.name] === "pending" && "Pendiente"}
                          {uploadStatus[file.name] === "uploading" && `Subiendo... ${fileProgress[file.name] || 0}%`}
                          {uploadStatus[file.name] === "success" && "Listo ✔️"}
                          {uploadStatus[file.name] === "error" && "Error ❌"}
                        </span>
                      </div>
                      {isSubmitting && uploadStatus[file.name] === 'uploading' && (
                         <div className="w-full bg-gray-200 rounded-full h-1.5">
                           <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${fileProgress[file.name] || 0}%` }}></div>
                         </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-end space-x-4 pt-6">
              <Button variant="outline" asChild type="button">
                <Link href="/admin/galeria">Cancelar</Link>
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                {isSubmitting ? "Creando álbum..." : "Crear Álbum"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}


    try {
      const albumRes = await fetch("/api/admin/albumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(albumData),
      });

      if (!albumRes.ok) {
        const errorData = await albumRes.json();
        throw new Error(errorData.message || "Error al crear el álbum.");
      }

      alert("Álbum creado con éxito!");
      router.push("/admin/galeria");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Nuevo Álbum de Fotos</CardTitle>
        <CardDescription>
          Complete los detalles y suba las imágenes para el nuevo álbum.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título del Álbum</Label>
              <Input id="titulo" name="titulo" placeholder="Ej: Entrega de ayudas técnicas en García" required value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="lugar">Lugar</Label>
                <Input id="lugar" name="lugar" placeholder="Ej: Tacarigua" required value={lugar} onChange={(e) => setLugar(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input id="fecha" name="fecha" type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imagenes">Imágenes</Label>
              <Input id="imagenes" name="imagenes" type="file" multiple required onChange={handleFileChange} disabled={isSubmitting}
                accept="image/jpeg, image/png"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="text-xs text-gray-500">
                Solo se permiten imágenes JPG o PNG. Tamaño máximo por archivo: 5MB.
              </p>
            </div>

            {isSubmitting && (
              <div className="space-y-4">
                <h4 className="font-semibold">Progreso de Subida</h4>
                <div>
                  <Label>Progreso Total</Label>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${overallProgress}%` }}></div>
                  </div>
                  <p className="text-sm text-right">{Math.round(overallProgress)}%</p>
                </div>
              </div>
            )}

            {files.length > 0 && (
              <div className="border rounded-lg p-4 space-y-2">
                <h4 className="font-semibold mb-2">Imágenes seleccionadas:</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  {files.map((file) => (
                    <li key={file.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span>{file.name}</span>
                        <span className="font-mono text-xs ml-4">
                          {uploadStatus[file.name] === "pending" && "Pendiente"}
                          {uploadStatus[file.name] === "uploading" && `Subiendo... ${fileProgress[file.name] || 0}%`}
                          {uploadStatus[file.name] === "success" && "Listo ✔️"}
                          {uploadStatus[file.name] === "error" && "Error ❌"}
                        </span>
                      </div>
                      {isSubmitting && uploadStatus[file.name] === 'uploading' && (
                         <div className="w-full bg-gray-200 rounded-full h-1.5">
                           <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${fileProgress[file.name] || 0}%` }}></div>
                         </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-end space-x-4 pt-6">
              <Button variant="outline" asChild type="button">
                <Link href="/admin/galeria">Cancelar</Link>
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                {isSubmitting ? "Creando álbum..." : "Crear Álbum"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}