"use client";

import { useState } from "react";
import TurnoCard from "./TurnoCard";
import type { Rol, Turno } from "@/lib/types";

const ESTADOS = ["Todos", "Pendiente", "Confirmado", "Cancelado"] as const;

// Componente interactivo (useState): filtro por estado y buscador
export default function TurnosExplorer({ turnos, rol }: { turnos: Turno[]; rol: Rol }) {
  const [estado, setEstado] = useState<(typeof ESTADOS)[number]>("Todos");
  const [busqueda, setBusqueda] = useState("");

  const q = busqueda.trim().toLowerCase();
  const filtrados = turnos.filter(
    (t) =>
      (estado === "Todos" || t.estado === estado) &&
      (!q || [t.especialidad, t.doctor, t.pacienteNombre].some((v) => v.toLowerCase().includes(q)))
  );

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-2">
          {ESTADOS.map((e) => (
            <button
              key={e}
              type="button"
              aria-pressed={estado === e}
              onClick={() => setEstado(e)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                estado === e
                  ? "bg-teal-600 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100"
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="busqueda" className="sr-only">
            Buscar turnos
          </label>
          <input
            id="busqueda"
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por especialidad, doctor o paciente"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm sm:w-80"
          />
        </div>
      </div>

      <p className="mb-3 text-sm text-slate-500" aria-live="polite">
        {filtrados.length} {filtrados.length === 1 ? "turno" : "turnos"}
      </p>

      {filtrados.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
          No hay turnos que coincidan.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtrados.map((t) => (
            <TurnoCard key={t.id} turno={t} rol={rol} />
          ))}
        </div>
      )}
    </div>
  );
}