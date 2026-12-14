import Link from "next/link";
import TurnosExplorer from "@/components/TurnosExplorer";
import { requireUser } from "@/lib/session";
import { getTurnos } from "@/lib/turnos";

// Server Component: trae los datos de la API en el servidor
export default async function TurnosPage({
  searchParams,
}: {
  searchParams: Promise<{ creado?: string }>;
}) {
  const user = await requireUser();
  const { creado } = await searchParams;
  const turnos = await getTurnos(user);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{user.rol === "Paciente" ? "Mis turnos" : "Turnos"}</h1>
        {user.rol === "Paciente" && (
          <Link href="/turnos/nuevo" className="rounded-md bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700">
            Sacar turno
          </Link>
        )}
      </div>

      {creado && (
        <p role="status" className="mb-4 rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">
          Tu turno se creó correctamente. Queda pendiente de confirmación.
        </p>
      )}

      <TurnosExplorer turnos={turnos} rol={user.rol} />
    </div>
  );
}