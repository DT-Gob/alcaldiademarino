// src/lib/db.ts
import { PrismaClient, Prisma } from "@prisma/client";

// Evita múltiples instancias de PrismaClient en desarrollo
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

console.log("ℹ️ Prisma Client inicializado.");

// Para la página pública de noticias (con paginación)
export async function getNoticias(page = 1, limit = 9) {
  try {
    const offset = (page - 1) * limit;
    const noticias = await prisma.noticia.findMany({
      orderBy: {
        fecha: "desc",
      },
      include: {
        autor: true,
      },
      take: limit,
      skip: offset,
    });
    return noticias;
  } catch (error) {
    console.error("❌ Error al obtener noticias paginadas:", error);
    return [];
  }
}

// Para la paginación de la página pública
export async function getNoticiasCount() {
  try {
    const count = await prisma.noticia.count();
    return count;
  } catch (error) {
    console.error("❌ Error al contar noticias:", error);
    return 0;
  }
}

// Para el panel de administración (con búsqueda)
export async function getAdminNoticias(query?: string) {
  try {
    const noticias = await prisma.noticia.findMany({
      where: {
        titulo: {
          contains: query,
          mode: "insensitive",
        },
      },
      orderBy: {
        fecha: "desc",
      },
      include: {
        autor: true,
      },
      take: 10,
    });
    return noticias;
  } catch (error) {
    console.error("❌ Error al obtener noticias para admin:", error);
    return [];
  }
}

export async function createNoticia(data: Prisma.NoticiaCreateInput) {
  try {
    const newNoticia = await prisma.noticia.create({
      data,
    });
    return newNoticia;
  } catch (error) {
    console.error("Error al crear noticia:", error);
    throw error;
  }
}

export async function getNoticiaBySlug(slug: string) {
  try {
    const noticia = await prisma.noticia.findUnique({
      where: { slug },
      include: {
        autor: true,
      },
    });
    return noticia;
  } catch (error) {
    console.error("Error al obtener noticia por slug:", error);
    return null;
  }
}

export async function getNoticiaById(id: number) {
  try {
    const noticia = await prisma.noticia.findUnique({
      where: { id },
      include: {
        autor: true,
      },
    });
    return noticia;
  } catch (error) {
    console.error("Error al obtener noticia por id:", error);
    return null;
  }
}

export async function deleteNoticia(id: number) {
  try {
    const deletedNoticia = await prisma.noticia.delete({
      where: { id },
    });
    return deletedNoticia;
  } catch (error) {
    console.error("Error al eliminar noticia:", error);
    throw error;
  }
}

export async function updateNoticia(
  id: number,
  data: Prisma.NoticiaUpdateInput,
) {
  try {
    const updatedNoticia = await prisma.noticia.update({
      where: { id },
      data,
    });
    return updatedNoticia;
  } catch (error) {
    console.error("Error al actualizar noticia:", error);
    throw error;
  }
}

export async function getUserByEmail(email: string) {
  try {
    const user = await prisma.usuario.findUnique({
      where: { email },
    });
    return user;
  } catch (error) {
    console.error("Error al obtener usuario por email:", error);
    return null;
  }
}

// Para la sección de noticias relacionadas
export async function getNoticiasRelacionadas(
  categoria: string,
  currentNoticiaId: number,
) {
  try {
    const noticias = await prisma.noticia.findMany({
      where: {
        categoria: categoria,
        id: {
          not: currentNoticiaId, // Excluir la noticia actual
        },
      },
      orderBy: {
        fecha: "desc",
      },
      include: {
        autor: true,
      },
      take: 3, // Traer 3 noticias relacionadas
    });
    return noticias;
  } catch (error) {
    console.error("❌ Error al obtener noticias relacionadas:", error);
    return [];
  }
}

export async function searchNoticias(query: string) {
  try {
    const noticias = await prisma.noticia.findMany({
      where: {
        OR: [
          {
            titulo: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            contenido: {
              contains: query,
              mode: "insensitive",
            },
          },
        ],
      },
      orderBy: {
        fecha: "desc",
      },
      include: {
        autor: true,
      },
    });
    return noticias;
  } catch (error) {
    console.error("❌ Error al buscar noticias:", error);
    return [];
  }
}

export async function getAlbumById(id: number) {
  try {
    const album = await prisma.album.findUnique({
      where: { id },
      include: {
        imagenes: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });
    return album;
  } catch (error) {
    console.error(`❌ Error al obtener el álbum con id ${id}:`, error);
    return null;
  }
}
