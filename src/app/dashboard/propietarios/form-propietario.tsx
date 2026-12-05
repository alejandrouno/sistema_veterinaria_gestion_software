"use client";

import { useActionState } from "react";
import { Aviso, Campo, claseBoton, claseInput } from "@/components/ui";
import { crearPropietario } from "./actions";

export function FormPropietario() {
  const [estado, accion, enviando] = useActionState(crearPropietario, undefined);
  const v = estado?.valores;

  return (
    <form action={accion} className="space-y-4">
      <h2 className="text-lg font-semibold">Nuevo propietario</h2>
      <Aviso estado={estado} />
      <Campo etiqueta="Nombre completo *" htmlFor="nombre">
        <input id="nombre" name="nombre" defaultValue={v?.nombre} required className={claseInput} />
      </Campo>
      <Campo etiqueta="Teléfono *" htmlFor="telefono">
        <input id="telefono" name="telefono" type="tel" defaultValue={v?.telefono} required className={claseInput} />
      </Campo>
      <Campo etiqueta="Correo electrónico" htmlFor="email">
        <input id="email" name="email" type="email" defaultValue={v?.email} className={claseInput} />
      </Campo>
      <Campo etiqueta="Dirección" htmlFor="direccion">
        <input id="direccion" name="direccion" defaultValue={v?.direccion} className={claseInput} />
      </Campo>
      <button type="submit" disabled={enviando} className={`${claseBoton} w-full`}>
        {enviando ? "Guardando..." : "Registrar propietario"}
      </button>
    </form>
  );
}
