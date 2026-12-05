"use server";

import { revalidatePath } from "next/cache";
import type { EstadoForm } from "@/components/ui";
import { obtenerUsuarioActual } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function crearPropietario(
  _estado: EstadoForm,
  formData: FormData,
): Promise<EstadoForm> {
  await obtenerUsuarioActual();

  const valores = {
    nombre: String(formData.get("nombre") ?? "").trim(),
    telefono: String(formData.get("telefono") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    direccion: String(formData.get("direccion") ?? "").trim(),
  };

  if (valores.nombre.length < 3)
    return { error: "El nombre debe tener al menos 3 caracteres.", valores };
  if (!/^\+?[\d\s-]{7,15}$/.test(valores.telefono))
    return { error: "El teléfono no es válido (7 a 15 dígitos).", valores };
  if (valores.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email))
    return { error: "El correo electrónico no es válido.", valores };

  await prisma.propietario.create({
    data: {
      nombre: valores.nombre,
      telefono: valores.telefono,
      email: valores.email || null,
      direccion: valores.direccion || null,
    },
  });

  revalidatePath("/dashboard", "layout");
  return { mensaje: `Propietario "${valores.nombre}" registrado.` };
}

export async function eliminarPropietario(id: number) {
  await obtenerUsuarioActual();
  await prisma.propietario.delete({ where: { id } });
  revalidatePath("/dashboard", "layout");
}
