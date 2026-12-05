import "server-only";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { obtenerSesion } from "@/lib/session";

export type UsuarioActual = {
  id: number;
  nombre: string;
  email: string;
  rol: string;
};

// Capa de acceso a datos: único lugar donde se lee la sesión y se valida
// que el usuario siga existiendo. Si no hay sesión válida, redirige al login.
export async function obtenerUsuarioActual(): Promise<UsuarioActual> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  const usuario = await prisma.usuario.findUnique({
    where: { id: sesion.usuarioId },
    select: { id: true, nombre: true, email: true, rol: true },
  });
  if (!usuario) redirect("/login");

  return usuario;
}
