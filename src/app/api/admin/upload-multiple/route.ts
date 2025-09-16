// src/app/api/admin/upload-multiple/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { writeFile } from "fs/promises";
import { join } from "path";
import { nanoid } from "nanoid";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "Archivos requeridos" }, { status: 400 });
    }

    const urls: string[] = [];

    for (const file of files) {
      // Validar tipo de archivo
      const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
      if (!allowedTypes.includes(file.type)) {
        // Si un archivo es inválido, podríamos optar por omitirlo o fallar todo.
        // Por ahora, fallaremos para informar al usuario.
        return NextResponse.json(
          {
            error: `Tipo de archivo no permitido: ${file.name}. Solo se permiten imágenes JPG, PNG o WebP`,
          },
          { status: 400 },
        );
      }

      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: `El archivo ${file.name} excede el límite de 5MB` },
          { status: 400 },
        );
      }

      // Guardar archivo
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const filename = `${nanoid()}-${Date.now()}.${file.type.split("/")[1]}`;
      const filepath = join(
        process.cwd(),
        "public",
        "imagenes-noticias",
        filename,
      );

      await writeFile(filepath, buffer);

      urls.push(`/imagenes-noticias/${filename}`);
    }

    return NextResponse.json({ urls });
  } catch (error) {
    console.error("Error al subir imágenes:", error);
    return NextResponse.json(
      { error: "Error al subir las imágenes" },
      { status: 500 },
    );
  }
}
