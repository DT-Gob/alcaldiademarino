# 🌐 Portal Oficial de la Alcaldía del Municipio Mariño

Este repositorio contiene el código fuente del portal web oficial de la Alcaldía del Municipio Mariño, una plataforma digital moderna, accesible y eficiente para servir a los ciudadanos.

---

## ✨ Visión General

El proyecto `alcaldia_marino_web` está construido con un stack de tecnologías de punta, enfocado en el rendimiento, la seguridad y la mantenibilidad. La arquitectura está diseñada para ofrecer una experiencia de usuario de alta calidad en el sitio público, junto con un panel de administración robusto y seguro para la gestión de contenido.

- **Sitio Público Estático:** Generado con `output: 'export'` de Next.js para un rendimiento y SEO óptimos.
- **Panel de Administración Dinámico:** Protegido y servido a través de Route Handlers de Next.js.
- **Calidad de Código Garantizada:** El código se valida con `TypeScript`, `ESLint` y `Biome` antes de cada commit.

---

## 🛠️ Stack Tecnológico Principal

| Categoría         | Tecnología                                       |
| ----------------- | ------------------------------------------------ |
| **Framework**     | Next.js 15.5.2 (con App Router)                  |
| **Lenguaje**      | TypeScript 5.9.2                                 |
| **Entorno**       | Bun                                              |
| **Base de Datos** | PostgreSQL                                       |
| **ORM**           | Prisma 6.15.0                                    |
| **UI**            | Tailwind CSS 3.4.17 + Componentes Shadcn/UI      |
| **Calidad**       | ESLint, Biome, TypeScript (`--noEmit`)           |
| **Autenticación** | JWT (con `jose`)                                 |
| **Validación**    | Zod                                              |

---

## 🚀 Guía de Inicio Rápido

Siga estos pasos para configurar el entorno de desarrollo local.

### 1. Pre-requisitos

- **Bun:** El entorno de ejecución de JavaScript. [Guía de instalación](https://bun.sh/docs/installation).
- **PostgreSQL:** Una instancia de base de datos PostgreSQL corriendo localmente o en la red.

### 2. Configuración del Entorno

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/alcaldia-marino/alcaldia-marino-web.git
    cd alcaldia-marino-web
    ```

2.  **Instalar dependencias:**
    ```bash
    bun install
    ```

3.  **Configurar variables de entorno:**
    Cree un archivo `.env.local` en la raíz del proyecto, copiando el ejemplo de `.env.example` (si existe) o usando la siguiente plantilla:
    ```env
    # URL de conexión a la base de datos PostgreSQL (proporcionada por su proveedor de BD)
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

    # Secreto para firmar los JSON Web Tokens (JWT). Genere una cadena segura.
    JWT_SECRET="su_secreto_super_seguro_aqui"
    ```

### 3. Base de Datos

1.  **Aplicar migraciones:**
    Este comando aplicará el esquema de la base de datos definido en `prisma/schema.prisma` a su instancia de PostgreSQL.
    ```bash
    npx prisma migrate dev
    ```

2.  **(Opcional) Poblar con datos de prueba:**
    Para llenar la base de datos con datos iniciales, ejecute el script de seed:
    ```bash
    bun run seed
    ```

### 4. Ejecutar la Aplicación

Inicie el servidor de desarrollo con Turbopack:
```bash
bun run dev
```
El sitio estará disponible en [http://localhost:3000](http://localhost:3000).

---

## ⚙️ Comandos Esenciales

- `bun run dev`: Inicia el servidor de desarrollo.
- `bun run build`: Genera el build de producción (incluyendo el export estático).
- `bun run lint`: **(Obligatorio antes de commit)** Ejecuta el chequeo de tipos de TypeScript y el linter de ESLint.
- `bun run format`: Formatea todo el código del proyecto usando Biome.

---

## ☁️ Despliegue

El proyecto está configurado para un despliegue continuo en **Netlify**. Cualquier push a la rama `main` iniciará un nuevo despliegue automático. La configuración se encuentra en el archivo `netlify.toml`.

---

## 📖 Documentación Arquitectónica

Para una guía detallada sobre la arquitectura, decisiones de diseño, estructura de carpetas y flujos de trabajo, consulte el **Mandato Arquitectónico** en el archivo [ONBOARDING.md](./ONBOARDING.md).