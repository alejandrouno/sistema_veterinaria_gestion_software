"use client";

import type { ReactNode } from "react";

// Clases compartidas para formularios y botones.
export const claseInput =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

export const claseBoton =
  "rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60";

export type EstadoForm =
  | { error?: string; mensaje?: string; valores?: Record<string, string> }
  | undefined;

export function Campo({
  etiqueta,
  htmlFor,
  children,
}: {
  etiqueta: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700">
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

export function Aviso({ estado }: { estado: EstadoForm }) {
  if (estado?.error)
    return (
      <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
        {estado.error}
      </p>
    );
  if (estado?.mensaje)
    return (
      <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
        {estado.mensaje}
      </p>
    );
  return null;
}

// Botón que pide confirmación antes de enviar la acción de eliminar.
export function BotonEliminar({
  accion,
  confirmacion,
}: {
  accion: () => Promise<void>;
  confirmacion: string;
}) {
  return (
    <form action={accion}>
      <button
        type="submit"
        onClick={(e) => {
          if (!confirm(confirmacion)) e.preventDefault();
        }}
        className="rounded-md px-2 py-1 text-xs text-red-600 hover:bg-red-50"
      >
        Eliminar
      </button>
    </form>
  );
}
