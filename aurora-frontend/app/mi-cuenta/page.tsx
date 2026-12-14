import Link from "next/link";
import TurnoCard from "@/components/TurnoCard";
import { requireUser } from "@/lib/session";
import { getResumen } from "@/lib/turnos";

// Ruta protegida: sin sesión redirige a /login
export default async function MiCuentaPage() {
  const user = await requireUser();
  const turnos = await getResumen(user);

  const titulo =
    user.rol === "Paciente" ? "Mis turnos" : user.rol === "Secretaria" ? "Turnos de hoy" : "Mi agenda";

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Hola, {user.nombre}</h1>
        <p className="mt-1 text-slate-600">
          {user.email} · <span className="font-medium">{user.rol}</span>
        </p>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{titulo}</h2>
          <Link href="/turnos" className="text-sm font-medium text-teal-700 hover:underline">
            Ver todos
          </Link>
        </div>

        {turnos.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No hay turnos para mostrar.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {turnos.slice(0, 6).map((t) => (
              <TurnoCard key={t.id} turno={t} rol={user.rol} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}