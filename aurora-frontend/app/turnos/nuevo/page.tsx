import NuevoTurnoForm from "@/components/NuevoTurnoForm";
import { requireUser } from "@/lib/session";

export default async function NuevoTurnoPage() {
  await requireUser(["Paciente"]);
  const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Sacar turno</h1>
      <NuevoTurnoForm hoy={hoy} />
    </div>
  );
}