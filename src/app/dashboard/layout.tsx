import { Suspense } from "react";
import { NavLink } from "@/components/nav-link";
import { obtenerUsuarioActual } from "@/lib/auth";
import { cerrarSesion } from "../login/actions";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3">
          <div className="flex items-center gap-6">
            <span className="text-xl font-semibold text-emerald-700">VetCare</span>
            <nav className="flex flex-wrap gap-1">
              <NavLink href="/dashboard">Inicio</NavLink>
              <NavLink href="/dashboard/propietarios">Propietarios</NavLink>
              <NavLink href="/dashboard/mascotas">Mascotas</NavLink>
            </nav>
          </div>
          <Suspense fallback={<span className="text-sm text-gray-400">Cargando…</span>}>
            <MenuUsuario />
          </Suspense>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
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
