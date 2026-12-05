import type { Metadata } from "next";
import { Suspense } from "react";
import { BotonEliminar, claseInput } from "@/components/ui";
import { obtenerUsuarioActual } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { eliminarPropietario } from "./actions";
import { FormPropietario } from "./form-propietario";

export const metadata: Metadata = {
  title: "Propietarios | VetCare",
};

export default function PropietariosPage({ searchParams }: PageProps<"/dashboard/propietarios">) {
  return (
    <>
      <h1 className="text-2xl font-bold">Propietarios</h1>
      <p className="mt-1 text-gray-600">Dueños registrados en la clínica.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm">
          <FormPropietario />
        </section>
        <section className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-2">
          <Suspense fallback={<p className="text-sm text-gray-400">Cargando…</p>}>
            <ListaPropietarios searchParams={searchParams} />
          </Suspense>
        </section>
      </div>
    </>
  );
}

async function ListaPropietarios({
  searchParams,
}: {
  searchParams: PageProps<"/dashboard/propietarios">["searchParams"];
}) {
  await obtenerUsuarioActual();
  const q = String((await searchParams).q ?? "").trim();

  const propietarios = await prisma.propietario.findMany({
    where: q
      ? { OR: [{ nombre: { contains: q } }, { telefono: { contains: q } }] }
      : undefined,
    include: { mascotas: { select: { nombre: true } } },
    orderBy: { nombre: "asc" },
  });

  return (
    <>
      <form className="mb-4 flex gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre o teléfono…"
          className={`${claseInput} mt-0`}
        />
        <button type="submit" className="rounded-lg border border-gray-300 px-4 text-sm hover:bg-gray-50">
          Buscar
        </button>
      </form>

      {propietarios.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          {q ? `Sin resultados para "${q}".` : "Aún no hay propietarios registrados."}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-gray-500">
              <tr>
                <th className="py-2 pr-4 font-medium">Nombre</th>
                <th className="py-2 pr-4 font-medium">Contacto</th>
                <th className="py-2 pr-4 font-medium">Mascotas</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody className="divide-y">
              {propietarios.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-4">
                    <p className="font-medium">{p.nombre}</p>
                    {p.direccion && <p className="text-xs text-gray-500">{p.direccion}</p>}
                  </td>
                  <td className="py-3 pr-4">
                    <p>{p.telefono}</p>
                    {p.email && <p className="text-xs text-gray-500">{p.email}</p>}
                  </td>
                  <td className="py-3 pr-4 text-gray-600">
                    {p.mascotas.length > 0 ? p.mascotas.map((m) => m.nombre).join(", ") : "—"}
                  </td>
                  <td className="py-3 text-right">
                    <BotonEliminar
                      accion={eliminarPropietario.bind(null, p.id)}
                      confirmacion={`¿Eliminar a ${p.nombre}? También se eliminarán sus mascotas.`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
