import Link from "next/link";

const modulos = [
  {
    titulo: "Pacientes",
    descripcion: "Registro de mascotas: especie, raza, edad, peso y datos clínicos.",
    icono: "🐾",
  },
  {
    titulo: "Propietarios",
    descripcion: "Datos de contacto de los dueños y mascotas asociadas.",
    icono: "👤",
  },
  {
    titulo: "Citas",
    descripcion: "Agenda de consultas, vacunaciones y controles.",
    icono: "📅",
  },
  {
    titulo: "Historial clínico",
    descripcion: "Diagnósticos, tratamientos y evolución de cada paciente.",
    icono: "📋",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-semibold text-emerald-700">VetCare</span>
          <Link
            href="/login"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Iniciar sesión
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <section className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">
            Sistema de Gestión Veterinaria
          </h1>
          <p className="mt-2 max-w-2xl text-gray-600">
            Administra pacientes, propietarios, citas e historial clínico de tu
            clínica veterinaria desde un solo lugar.
          </p>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modulos.map((modulo) => (
            <article
              key={modulo.titulo}
              className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm"
            >
              <div className="text-3xl" aria-hidden>
                {modulo.icono}
              </div>
              <h2 className="mt-4 text-lg font-semibold">{modulo.titulo}</h2>
              <p className="mt-1 text-sm text-gray-600">{modulo.descripcion}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-emerald-100 bg-white py-4 text-center text-sm text-gray-500">
        VetCare · Gestión de la Configuración del Software
      </footer>
    </div>
  );
}
