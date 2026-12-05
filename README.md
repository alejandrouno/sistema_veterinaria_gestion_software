# VetCare — Sistema de Gestión Veterinaria

Sistema web para la gestión de clínicas veterinarias: pacientes, propietarios,
citas e historial clínico. Construido con **Next.js**, **TypeScript** y
**Tailwind CSS**.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación y ejecución

```bash
npm install            # instala dependencias y genera el cliente de Prisma
cp .env.example .env   # configura la conexión a la base de datos
npm run db:migrate     # crea la base de datos SQLite con las tablas
npm run dev
```

## Base de datos

- **Motor:** SQLite (archivo local `prisma/dev.db`, no se sube al repositorio).
- **ORM:** Prisma. El esquema está en `prisma/schema.prisma` y las migraciones
  en `prisma/migrations/`, ambos versionados en Git.
- `npm run db:studio` abre una interfaz web para ver y editar los datos.

Abrir [http://localhost:3000](http://localhost:3000).

## Gestión de la configuración

### Estrategia de ramas (GitFlow)

| Rama        | Propósito                                                   |
| ----------- | ----------------------------------------------------------- |
| `main`      | Código estable en producción. Cada versión lleva un tag.    |
| `develop`   | Integración de las nuevas funcionalidades.                  |
| `feature/*` | Nuevas funcionalidades. Salen de `develop` y vuelven a ella.|
| `hotfix/*`  | Correcciones urgentes. Salen de `main` y se integran en `main` y `develop`. |

### Convención de commits (Conventional Commits)

| Tipo       | Uso                                  |
| ---------- | ------------------------------------ |
| `feat`     | Nueva funcionalidad                  |
| `fix`      | Corrección de un error               |
| `docs`     | Cambios en la documentación          |
| `refactor` | Cambio de código sin alterar su comportamiento |
| `chore`    | Tareas de mantenimiento              |

### Versionado semántico

Formato `MAJOR.MINOR.PATCH`:

- **MAJOR**: cambios incompatibles.
- **MINOR**: nueva funcionalidad compatible.
- **PATCH**: corrección de errores.

Cada versión publicada en `main` se marca con un tag anotado (`v1.0.0`, `v1.1.0`, …).
