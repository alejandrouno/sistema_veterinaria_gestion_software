# Changelog

Todos los cambios relevantes del proyecto se documentan en este archivo.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [1.2.0] - 2026-12-05

### Añadido

- Módulo de propietarios: registro, búsqueda y eliminación.
- Módulo de mascotas: registro asociado a un propietario.
- Menú de navegación y resumen con totales en el panel.

## [1.1.1] - 2026-12-05

### Corregido

- La fecha del panel mostraba el día siguiente por la noche (se calculaba en UTC).

## [1.1.0] - 2026-12-05

### Añadido

- Módulo de inicio de sesión (`/login`) con validación de campos.
- Tabla `Usuario` y usuario administrador inicial (`npm run db:seed`).
- Sesión en cookie `httpOnly` firmada con JWT y contraseñas con bcrypt.
- Panel `/dashboard` protegido y cierre de sesión.

### Corregido

- El login fallaba si el correo tenía mayúsculas o espacios.

### Cambiado

- La lista de módulos se centraliza en `src/lib/modulos.ts`.

## [1.0.0] - 2026-12-05

### Añadido

- Estructura inicial del proyecto con Next.js, TypeScript y Tailwind CSS.
- Página de inicio con los módulos del sistema: pacientes, propietarios, citas
  e historial clínico.
- Configuración de la base de datos SQLite con Prisma ORM.
- Documentación de la estrategia GitFlow, convención de commits y versionado.
