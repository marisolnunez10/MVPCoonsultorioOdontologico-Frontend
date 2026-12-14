import Link from "next/link";
import ActionButton from "./ActionButton";
import EstadoBadge from "./EstadoBadge";
import { cancelarTurno, confirmarTurno, eliminarTurno } from "@/app/actions/turnos";
import { formatearFecha } from "@/lib/format";
import type { Rol, Turno } from "@/lib/types";

export default function TurnoCard({
  turno,
  rol,
  conLinkDetalle = true,
}: {
  turno: Turno;
  rol: Rol;
  conLinkDetalle?: boolean;
}) {
  const puedeConfirmar = rol === "Secretaria" && turno.estado === "Pendiente";
  const puedeCancelar = (rol === "Secretaria" || rol === "Paciente") && turno.estado !== "Cancelado";
  const puedeEliminar = rol === "Secretaria";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold">{turno.especialidad}</h3>
          <p className="text-sm text-slate-600">
            {formatearFecha(turno.fecha)} · {turno.hora} hs
          </p>
        </div>
        <div className="flex items-center gap-2">
          {turno.esUrgencia && (
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
              Urgente
            </span>
          )}
          <EstadoBadge estado={turno.estado} />
        </div>
      </div>

      <dl className="mt-3 grid gap-1 text-sm text-slate-700 sm:grid-cols-2">
        <div>
          <dt className="inline font-medium">Doctor: </dt>
          <dd className="inline">{turno.doctor}</dd>
        </div>
        {rol !== "Paciente" && (
          <div>
            <dt className="inline font-medium">Paciente: </dt>
            <dd className="inline">{turno.pacienteNombre}</dd>
          </div>
        )}
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {conLinkDetalle && (
          <Link
            href={`/turnos/${turno.id}`}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50"
          >
            Ver detalle
          </Link>
        )}
        {puedeConfirmar && (
          <form action={confirmarTurno.bind(null, turno.id)}>
            <ActionButton variant="primary">Confirmar</ActionButton>
          </form>
        )}
        {puedeCancelar && (
          <form action={cancelarTurno.bind(null, turno.id)}>
            <ActionButton>Cancelar turno</ActionButton>
          </form>
        )}
        {puedeEliminar && (
          <form action={eliminarTurno.bind(null, turno.id)}>
            <ActionButton variant="danger">Eliminar</ActionButton>
          </form>
        )}
      </div>
    </article>
  );
}