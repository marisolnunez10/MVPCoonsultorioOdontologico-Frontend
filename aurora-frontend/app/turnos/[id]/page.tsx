import Link from "next/link";
import { notFound } from "next/navigation";
import TurnoCard from "@/components/TurnoCard";
import { requireUser } from "@/lib/session";
import { getTurno } from "@/lib/turnos";

// Ruta dinámica [id]
export default async function TurnoDetallePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;

  const turnoId = Number(id);
  if (!Number.isInteger(turnoId)) notFound();

  const turno = await getTurno(turnoId);
  if (!turno) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/turnos" className="text-sm font-medium text-teal-700 hover:underline">
        ← Volver a turnos
      </Link>
      <h1 className="mb-4 mt-3 text-2xl font-bold">Turno #{turno.id}</h1>
      <TurnoCard turno={turno} rol={user.rol} conLinkDetalle={false} />
    </div>
  );
}