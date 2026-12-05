// Módulos del sistema. Lista única usada en la página de inicio y en el panel.
export type Modulo = {
  titulo: string;
  descripcion: string;
  icono: string;
};

export const MODULOS: Modulo[] = [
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
