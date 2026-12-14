import type { EstadoTurno } from "@/lib/types";

const colores: Record<EstadoTurno, string> = {
  Pendiente: "bg-amber-100 text-amber-800",
  Confirmado: "bg-emerald-100 text-emerald-800",
  Cancelado: "bg-slate-200 text-slate-600",
};

export default function EstadoBadge({ estado }: { estado: EstadoTurno }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${colores[estado]}`}>
      {estado}
    </span>
  );
}