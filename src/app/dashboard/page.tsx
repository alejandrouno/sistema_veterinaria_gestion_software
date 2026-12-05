import type { Metadata } from "next";
import { Suspense } from "react";
import { obtenerUsuarioActual } from "@/lib/auth";
import { cerrarSesion } from "../login/actions";

export const metadata: Metadata = {
  title: "Panel | VetCare",
};

const modulos = [
  { titulo: "Pacientes", icono: "🐾" },
  { titulo: "Propietarios", icono: "👤" },
  { titulo: "Citas", icono: "📅" },
  { titulo: "Historial clínico", icono: "📋" },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-semibold text-emerald-700">VetCare</span>
          <Suspense fallback={<span className="text-sm text-gray-400">Cargando…</span>}>
            <MenuUsuario />
          </Suspense>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <Suspense fallback={<div className="h-16" />}>
          <Bienvenida />
        </Suspense>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modulos.map((modulo) => (
            <article
              key={modulo.titulo}
              className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm"
            >
              <div className="text-3xl" aria-hidden>
                {modulo.icono}
              </div>
              <h2 className="mt-4 text-lg font-semibold">{modulo.titulo}</h2>
              <p className="mt-1 text-sm text-gray-500">Próximamente</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

async function MenuUsuario() {
  const usuario = await obtenerUsuarioActual();
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-gray-600">
        {usuario.nombre} · <span className="text-gray-400">{usuario.rol}</span>
      </span>
      <form action={cerrarSesion}>
        <button
          type="submit"
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
        >
          Cerrar sesión
        </button>
      </form>
    </div>
  );
}

async function Bienvenida() {
  const usuario = await obtenerUsuarioActual();
  const hoy = new Date().toISOString().slice(0, 10);
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight">
        Bienvenido, {usuario.nombre}
      </h1>
      <p className="mt-1 text-gray-600">Fecha: {hoy}</p>
    </section>
  );
}
