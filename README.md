# VetCare — Sistema de Gestión Veterinaria

Sistema web para la gestión de clínicas veterinarias: pacientes, propietarios,
citas e historial clínico. Construido con **Next.js**, **TypeScript** y
**Tailwind CSS**.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación y ejecución (paso a paso)

Requisitos previos: tener instalado [Node.js 20 o superior](https://nodejs.org)
(incluye npm) y [Git](https://git-scm.com). Comprobar con `node -v` y `git --version`.

```bash
# 1. Clonar el repositorio y entrar a la carpeta
git clone https://github.com/alejandrouno/sistema_veterinaria_gestion_software.git
cd sistema_veterinaria_gestion_software

# 2. Instalar dependencias (también genera el cliente de Prisma)
npm install

# 3. Crear el archivo de configuración .env a partir del ejemplo
cp .env.example .env          # PowerShell / Git Bash / Linux / macOS
# copy .env.example .env      # Símbolo del sistema (cmd) de Windows

# 4. Crear la base de datos SQLite con sus tablas
npm run db:migrate

# 5. Cargar el usuario administrador y datos de ejemplo
npm run db:seed

# 6. Iniciar el servidor de desarrollo
npm run dev
```

7. Abrir [http://localhost:3000](http://localhost:3000), pulsar **Iniciar sesión**
   e ingresar con `admin@vetcare.com` / `Admin123!`.

Para detener el servidor: `Ctrl + C`.

### Problemas frecuentes

| Problema | Solución |
| -------- | -------- |
| `Falta la variable de entorno SESSION_SECRET` | No se creó el `.env`: repetir el paso 3. |
| `Cannot read properties of undefined (reading 'findMany')` | Ejecutar `npm run db:migrate` y reiniciar `npm run dev`. |
| `Another next dev server is already running` | Ya hay un servidor abierto: usarlo o cerrarlo con `Ctrl + C`. |
| El puerto 3000 está ocupado | Next.js usará otro (por ejemplo 3001); ver la URL en la terminal. |
| Correo o contraseña incorrectos | Ejecutar `npm run db:seed` para crear el usuario administrador. |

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

### Propietarios y mascotas (`/dashboard/propietarios`, `/dashboard/mascotas`)

- Registro, búsqueda y eliminación de propietarios.
- Registro de mascotas (especie, raza, edad, peso) asociadas a un propietario.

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
