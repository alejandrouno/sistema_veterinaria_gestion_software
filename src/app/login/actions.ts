"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { crearSesion, eliminarSesion } from "@/lib/session";

export type EstadoLogin =
  | {
      error?: string;
      errores?: { email?: string; password?: string };
      email?: string;
    }
  | undefined;

export async function iniciarSesion(
  _estadoAnterior: EstadoLogin,
  formData: FormData,
): Promise<EstadoLogin> {
  // Los correos no distinguen mayúsculas y el autocompletado suele dejar
  // espacios: se normalizan para que coincidan con los guardados.
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  const errores: { email?: string; password?: string } = {};
  if (!email) errores.email = "Ingresa tu correo electrónico.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errores.email = "El correo electrónico no es válido.";
  if (!password) errores.password = "Ingresa tu contraseña.";

  if (errores.email || errores.password) {
    return { errores, email };
  }

  const usuario = await prisma.usuario.findUnique({ where: { email } });
  const passwordValida =
    usuario !== null && (await bcrypt.compare(password, usuario.password));

  if (!usuario || !passwordValida) {
    // Mismo mensaje en ambos casos para no revelar qué correos existen.
    return { error: "Correo o contraseña incorrectos.", email };
  }

  await crearSesion(usuario.id);
  redirect("/dashboard");
}

export async function cerrarSesion() {
  await eliminarSesion();
  redirect("/login");
}
