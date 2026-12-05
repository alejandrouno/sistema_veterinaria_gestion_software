"use server";

import { revalidatePath } from "next/cache";
import type { EstadoForm } from "@/components/ui";
import { obtenerUsuarioActual } from "@/lib/auth";
import { ESPECIES } from "@/lib/especies";
import { prisma } from "@/lib/prisma";

export async function crearMascota(
  _estado: EstadoForm,
  formData: FormData,
): Promise<EstadoForm> {
  await obtenerUsuarioActual();

  const valores = {
    nombre: String(formData.get("nombre") ?? "").trim(),
    especie: String(formData.get("especie") ?? ""),
    raza: String(formData.get("raza") ?? "").trim(),
    edad: String(formData.get("edad") ?? "").trim(),
    peso: String(formData.get("peso") ?? "").trim(),
    propietarioId: String(formData.get("propietarioId") ?? ""),
  };

  const edad = valores.edad === "" ? null : Number(valores.edad);
  const peso = valores.peso === "" ? null : Number(valores.peso);
  const propietarioId = Number(valores.propietarioId);

  if (valores.nombre.length < 2)
    return { error: "El nombre debe tener al menos 2 caracteres.", valores };
  if (!ESPECIES.includes(valores.especie))
    return { error: "Selecciona una especie.", valores };
  if (edad !== null && (!Number.isInteger(edad) || edad < 0 || edad > 40))
    return { error: "La edad debe ser un número entero entre 0 y 40.", valores };
  if (peso !== null && (!Number.isFinite(peso) || peso <= 0 || peso > 200))
    return { error: "El peso debe estar entre 0 y 200 kg.", valores };

  const propietario = await prisma.propietario.findUnique({ where: { id: propietarioId } });
  if (!propietario) return { error: "Selecciona un propietario.", valores };

  await prisma.mascota.create({
    data: {
      nombre: valores.nombre,
      especie: valores.especie,
      raza: valores.raza || null,
      edad,
      peso,
      propietarioId,
    },
  });

  revalidatePath("/dashboard", "layout");
  return { mensaje: `Mascota "${valores.nombre}" registrada.` };
}

export async function eliminarMascota(id: number) {
  await obtenerUsuarioActual();
  await prisma.mascota.delete({ where: { id } });
  revalidatePath("/dashboard", "layout");
}
