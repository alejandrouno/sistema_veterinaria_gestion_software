"use client";

import { useSyncExternalStore } from "react";

const formato = new Intl.DateTimeFormat("es", { dateStyle: "full" });

const sinSuscripcion = () => () => {};

// Muestra la fecha de hoy en la zona horaria del navegador del usuario.
// En el servidor no se calcula (devuelve null), porque el servidor no conoce
// la zona horaria del usuario y en UTC la fecha puede ser la del día siguiente.
export function FechaHoy() {
  const fecha = useSyncExternalStore(
    sinSuscripcion,
    () => formato.format(new Date()),
    () => null,
  );

  return <span className="capitalize">{fecha ?? " "}</span>;
}
