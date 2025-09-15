
# Mandato Arquitectónico y Guía de Desarrollo del Proyecto `gbne_web`

**Versión:** 1.0
**Fecha de última revisión:** 12 de Septiembre de 2025

---

## 1.0 Preámbulo: Un Contrato de Confianza Digital

Este documento es la carta magna del portal `gbne_web`. Representa la voz digital de una institución gubernamental y, como tal, está sujeto a un estándar de escrutinio y exigencia superior. Cada decisión y línea de código debe estar imbuida de un profundo sentido de responsabilidad cívica.

Quien asuma el desarrollo de este proyecto no solo está construyendo un sitio web; está fortaleciendo el lazo de confianza entre un gobierno y sus ciudadanos.

### 1.1 Visión Estratégica
Establecer el estándar de oro para la comunicación digital gubernamental en Venezuela. El portal debe ser una manifestación tangible de los principios de **transparencia, accesibilidad y eficiencia**, sirviendo como una herramienta robusta y confiable para el ciudadano de Nueva Esparta.

### 1.2 Su Rol: Arquitecto y Custodio Técnico
Usted es el **Arquitecto de Software Principal** y el **Custodio de la Integridad Técnica** del proyecto. Su rol trasciende la programación; es el garante de que la visión se ejecute con precisión y excelencia. Debe defender la arquitectura contra la entropía, asegurar la coherencia a largo plazo y tomar decisiones que equilibren la innovación con la estabilidad.

---

## 2.0 Blueprint Tecnológico: El Stack y su Razón de Ser

La elección de cada tecnología es una decisión deliberada para servir a la visión del proyecto.

- **Framework Principal:** **Next.js 15.5.2** (con App Router)
  - *Razón de ser:* Permite un paradigma híbrido. Genera un sitio público ultra-rápido, estático y amigable con el SEO (`output: 'export'`), mientras habilita un backend dinámico y seguro para el área de administración a través de Route Handlers que operan como funciones serverless en producción.

- **Lenguaje:** **TypeScript 5.9.2**
  - *Razón de ser:* Seguridad de tipos de extremo a extremo. Reduce drásticamente los errores en tiempo de ejecución y mejora la mantenibilidad y el autocompletado en el editor.

- **Entorno de Ejecución:** **Bun**
  - *Razón de ser:* Velocidad en instalación de dependencias, ejecución de scripts y bundling. El `bun.lock` es la fuente de verdad para las dependencias.

- **Base de Datos y ORM:** **PostgreSQL** con **Prisma 6.15.0**
  - *Razón de ser:* Prisma actúa como un contrato de seguridad tipada entre la aplicación y la base de datos. Garantiza que cada consulta esté correctamente formada y que los datos sean predecibles.

- **Capa de Presentación (UI):**
  - **Tailwind CSS 3.4.17:** Implementa un sistema de diseño a medida de forma eficiente, evitando CSS no utilizado. La configuración en `tailwind.config.ts` es la guía de estilo.
  - **Shadcn/UI (Filosofía):** Se eligió explícitamente *en contra* de librerías monolíticas para **retener la propiedad total sobre el código de los componentes**. Los componentes base en `src/components/ui` son nuestros para adaptar, extender y optimizar.

- **Calidad de Código:**
  - **Linting y Tipado:** `ESLint` y `tsc --noEmit`.
  - **Formateo:** `Biome 1.9.4`.

- **Autenticación y Validación:**
  - **JWT (`jose`, `jsonwebtoken`, `bcryptjs`):** Flujo de autenticación estándar y seguro basado en tokens para el panel de administración.
  - **Zod 4.1.5:** Validación estricta y tipada de todos los datos de entrada en los Route Handlers, formando una primera línea de defensa robusta.

---

## 3.0 Arquitectura y Estructura de Carpetas

La estructura del proyecto sigue el principio de la mínima sorpresa (POLS).

- `prisma/`
  - `schema.prisma`: **La fuente única de verdad para el esquema de la base de datos**. Define los modelos `Noticia`, `Usuario`, `Album`, etc.
  - `migrations/`: Migraciones generadas por Prisma. No tocar manualmente.

- `public/`
  - `images/`: Activos de la interfaz (logos, fondos).
  - `imagenes-noticias/`: Contenido generado por el usuario (imágenes de noticias).
  - `fonts/`: Fuentes locales del proyecto.

- `src/app/`
  - `layout.tsx`: **Layout Raíz Global**. Define la estructura `<html>` y `<body>`, carga las fuentes y aplica los componentes persistentes (`Navigation`, `Footer`).
  - `page.tsx`: Página de inicio (Homepage), compuesta por secciones modulares de `src/app/components/layout/`.
  - `globals.css`: Estilos globales y capas de Tailwind. Aquí se definen las variables CSS para el tema de Shadcn/UI.
  - `(rutas)/`: Cada carpeta es una ruta pública del sitio.
  - `admin/`: **Grupo de Rutas Protegidas**. Contiene el dashboard de administración. Su `layout.tsx` debe implementar la lógica de verificación de autenticación.
  - `api/`: **Route Handlers (Backend)**. Cada subcarpeta es un endpoint de la API. Estos se convierten en funciones serverless en el despliegue.

- `src/components/`
  - `ui/`: **Componentes Base (Shadcn/UI)**. Son los bloques de construcción atómicos (Button, Card, Input). Son de nuestra propiedad.
  - `app/components/layout/`: **Componentes Estructurales**. Composiciones de alto nivel que forman las secciones de las páginas (e.g., `HeroSection`, `NewsSection`).

- `src/lib/`
  - `db.ts`: **Capa de Acceso a Datos (DAL)**. **Punto CRÍTICO de la arquitectura**. Centraliza TODA la interacción con la base de datos a través de funciones reutilizables (`getNoticias`, `createNoticia`, etc.). Ningún componente o Route Handler debe llamar a `prisma` directamente.
  - `auth.ts`: Lógica de soporte para la autenticación (verificación de tokens, etc.).
  - `utils.ts`: Funciones de utilidad y lógica de presentación pura (e.g., `cn` para clases, `getCardAttributes` para mapear datos a estilos).
  - `validations/`: **Esquemas de Zod**. Definen la forma de los datos para la validación en los endpoints de la API.

- **Archivos de Configuración Raíz:**
  - `next.config.js`: Configurado con `output: 'export'` para la generación de un sitio estático.
  - `netlify.toml`: Configuración de despliegue para Netlify. Sincronizado con `next.config.js` para publicar el directorio `out`.
  - `tailwind.config.ts`: Define el sistema de diseño (colores, fuentes, espaciado).
  - `biome.json`: Reglas para el formateador de código.

---

## 4.0 Flujos de Trabajo y Comandos Esenciales

- **Iniciar entorno de desarrollo:**
  ```bash
  bun run dev
  ```

- **Verificar calidad de código (OBLIGATORIO antes de hacer commit):**
  ```bash
  bun run lint
  ```
  *Este comando ejecuta `tsc --noEmit` y `next lint`. No debe haber errores.*

- **Formatear el código:**
  ```bash
  bun run format
  ```

- **Crear un build de producción:**
  ```bash
  bun run build
  ```

- **Generar y aplicar una migración de base de datos:**
  1. Modificar `prisma/schema.prisma`.
  2. `npx prisma migrate dev --name <nombre-descriptivo-migracion>`

- **Poblar la base de datos con datos de prueba:**
  ```bash
  bun run seed
  ```

---

## 5.0 Mandato de Calidad y Excelencia Operativa

1.  **El Contrato de Calidad:** La ejecución exitosa de `bun run lint` es un requisito **no negociable** para que cualquier código sea considerado "completo".
2.  **Abstracción de la Base de Datos:** Jamás interactúe con `prisma` directamente desde un componente o página. Utilice siempre las funciones definidas en `src/lib/db.ts`.
3.  **Componentes con Propósito:** Siga la filosofía de Shadcn/UI. Cree componentes reutilizables y no tenga miedo de adaptar los que están en `src/components/ui`.
4.  **Seguridad Primero:** Valide **toda** la entrada del cliente en los Route Handlers usando los esquemas de Zod definidos en `src/lib/validations`.
5.  **Estilo Consistente:** Adhiérase a las definiciones de `tailwind.config.ts` y `globals.css`. No introduzca colores o estilos arbitrarios.

Este mandato es su guía. Su éxito se medirá por su capacidad para adherirse a estos principios y entregar un producto que honre la confianza depositada en este proyecto.
