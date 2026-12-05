import type { Metadata } from "next";
import { Suspense } from "react";
import { BotonEliminar } from "@/components/ui";
import { obtenerUsuarioActual } from "@/lib/auth";
import { ICONO_ESPECIE } from "@/lib/especies";
import { prisma } from "@/lib/prisma";
import { eliminarMascota } from "./actions";
import { FormMascota } from "./form-mascota";

export const metadata: Metadata = {
  title: "Mascotas | VetCare",
};

export default function MascotasPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Mascotas</h1>
      <p className="mt-1 text-gray-600">Pacientes registrados y sus propietarios.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm">
          <Suspense fallback={<p className="text-sm text-gray-400">Cargando…</p>}>
            <Formulario />
          </Suspense>
        </section>
        <section className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-2">
          <Suspense fallback={<p className="text-sm text-gray-400">Cargando…</p>}>
            <ListaMascotas />
          </Suspense>
        </section>
      </div>
    </>
  );
}

async function Formulario() {
  await obtenerUsuarioActual();
  const propietarios = await prisma.propietario.findMany({
    select: { id: true, nombre: true },
    orderBy: { nombre: "asc" },
  });
  return <FormMascota propietarios={propietarios} />;
}

async function ListaMascotas() {
  await obtenerUsuarioActual();
  const mascotas = await prisma.mascota.findMany({
    include: { propietario: { select: { nombre: true, telefono: true } } },
    orderBy: { nombre: "asc" },
  });

  if (mascotas.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-500">
        Aún no hay mascotas registradas.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {mascotas.map((m) => (
        <li key={m.id} className="rounded-lg border border-gray-100 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden>
                {ICONO_ESPECIE[m.especie] ?? "🐾"}
              </span>
              <div>
                <p className="font-semibold">{m.nombre}</p>
                <p className="text-xs text-gray-500">
                  {m.especie}
                  {m.raza && ` · ${m.raza}`}
                </p>
              </div>
            </div>
            <BotonEliminar
              accion={eliminarMascota.bind(null, m.id)}
              confirmacion={`¿Eliminar a ${m.nombre}?`}
            />
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-1 text-sm">
            <dt className="text-gray-500">Edad</dt>
            <dd>{m.edad !== null ? `${m.edad} ${m.edad === 1 ? "año" : "años"}` : "—"}</dd>
            <dt className="text-gray-500">Peso</dt>
            <dd>{m.peso !== null ? `${m.peso} kg` : "—"}</dd>
            <dt className="text-gray-500">Dueño</dt>
            <dd>
              {m.propietario.nombre}
              <span className="block text-xs text-gray-500">{m.propietario.telefono}</span>
            </dd>
          </dl>
        </li>
      ))}
    </ul>
  );
}
