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
npm run db:seed        # crea el usuario administrador
npm run dev
```

### Variables de entorno

| Variable         | Descripción                                        |
| ---------------- | -------------------------------------------------- |
| `DATABASE_URL`   | Ruta del archivo SQLite (`file:./prisma/dev.db`).  |
| `SESSION_SECRET` | Clave aleatoria para firmar la cookie de sesión.   |

## Módulos

### Inicio de sesión (`/login`)

- Acceso del personal de la clínica con correo y contraseña.
- Usuario de prueba creado por `npm run db:seed`:

  | Correo              | Contraseña  | Rol   |
  | ------------------- | ----------- | ----- |
  | `admin@vetcare.com` | `Admin123!` | ADMIN |

- Las contraseñas se guardan cifradas con **bcrypt**.
- La sesión se guarda en una cookie `httpOnly` firmada (JWT) que dura 8 horas.
- `/dashboard` solo es accesible con sesión iniciada; sin ella, el sistema
  redirige a `/login`.

| Archivo                    | Responsabilidad                                  |
| -------------------------- | ------------------------------------------------ |
| `src/app/login/`           | Página, formulario y acciones de login/logout.   |
| `src/lib/session.ts`       | Crear, leer y eliminar la cookie de sesión.      |
| `src/lib/auth.ts`          | Obtener el usuario actual a partir de la sesión. |
| `src/proxy.ts`             | Redirecciones según el estado de la sesión.      |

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
