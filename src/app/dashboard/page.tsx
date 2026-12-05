import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FechaHoy } from "@/components/fecha-hoy";
import { obtenerUsuarioActual } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Panel | VetCare",
};

export default function DashboardPage() {
  return (
    <>
      <Suspense fallback={<div className="h-16" />}>
        <Bienvenida />
      </Suspense>
      <Suspense fallback={<div className="mt-8 h-32" />}>
        <Resumen />
      </Suspense>
    </>
  );
}

async function Bienvenida() {
  const usuario = await obtenerUsuarioActual();
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight">
        Bienvenido, {usuario.nombre}
      </h1>
      <p className="mt-1 text-gray-600">
        <FechaHoy />
      </p>
    </section>
  );
}

async function Resumen() {
  await obtenerUsuarioActual();
  const [propietarios, mascotas] = await Promise.all([
    prisma.propietario.count(),
    prisma.mascota.count(),
  ]);

  const tarjetas = [
    { titulo: "Propietarios", valor: propietarios, icono: "👤", href: "/dashboard/propietarios" },
    { titulo: "Mascotas", valor: mascotas, icono: "🐾", href: "/dashboard/mascotas" },
  ];

  return (
    <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {tarjetas.map((t) => (
        <Link
          key={t.titulo}
          href={t.href}
          className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow"
        >
          <div className="text-3xl" aria-hidden>
            {t.icono}
          </div>
          <p className="mt-4 text-3xl font-bold">{t.valor}</p>
          <h2 className="text-sm font-medium text-gray-600">{t.titulo}</h2>
        </Link>
      ))}
    </section>
  );
}
