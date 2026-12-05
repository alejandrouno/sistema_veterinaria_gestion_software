"use client";

import { useActionState } from "react";
import { Aviso, Campo, claseBoton, claseInput } from "@/components/ui";
import { ESPECIES } from "@/lib/especies";
import { crearMascota } from "./actions";

export function FormMascota({
  propietarios,
}: {
  propietarios: { id: number; nombre: string }[];
}) {
  const [estado, accion, enviando] = useActionState(crearMascota, undefined);
  const v = estado?.valores;

  if (propietarios.length === 0) {
    return (
      <p className="text-sm text-gray-600">
        Primero registra un propietario en la sección <strong>Propietarios</strong>.
      </p>
    );
  }

  return (
    <form action={accion} className="space-y-4">
      <h2 className="text-lg font-semibold">Nueva mascota</h2>
      <Aviso estado={estado} />
      <Campo etiqueta="Nombre *" htmlFor="nombre">
        <input id="nombre" name="nombre" defaultValue={v?.nombre} required className={claseInput} />
      </Campo>
      <Campo etiqueta="Propietario *" htmlFor="propietarioId">
        <select id="propietarioId" name="propietarioId" defaultValue={v?.propietarioId ?? ""} required className={claseInput}>
          <option value="" disabled>
            Selecciona…
          </option>
          {propietarios.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
      </Campo>
      <div className="grid grid-cols-2 gap-3">
        <Campo etiqueta="Especie *" htmlFor="especie">
          <select id="especie" name="especie" defaultValue={v?.especie ?? ""} required className={claseInput}>
            <option value="" disabled>
              Selecciona…
            </option>
            {ESPECIES.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Raza" htmlFor="raza">
          <input id="raza" name="raza" defaultValue={v?.raza} className={claseInput} />
        </Campo>
        <Campo etiqueta="Edad (años)" htmlFor="edad">
          <input id="edad" name="edad" type="number" min={0} max={40} defaultValue={v?.edad} className={claseInput} />
        </Campo>
        <Campo etiqueta="Peso (kg)" htmlFor="peso">
          <input id="peso" name="peso" type="number" min={0} step="0.1" defaultValue={v?.peso} className={claseInput} />
        </Campo>
      </div>
      <button type="submit" disabled={enviando} className={`${claseBoton} w-full`}>
        {enviando ? "Guardando..." : "Registrar mascota"}
      </button>
    </form>
  );
}
