import Link from "next/link";
import { getUser } from "@/lib/session";

const beneficios = [
  { titulo: "Sacá tu turno online", texto: "Elegí especialidad, doctor, día y hora sin llamar por teléfono." },
  { titulo: "Seguí el estado", texto: "Mirá si tu turno está pendiente, confirmado o cancelado." },
  { titulo: "Para todo el equipo", texto: "Pacientes, recepción y doctores, cada uno con su vista." },
];

export default async function Home() {
  const user = await getUser();

  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 px-6 py-14 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">Consultorio Odontológico Aurora</h1>
        <p className="mx-auto mt-3 max-w-xl text-teal-50">
          Gestioná tus turnos de forma simple y rápida.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {user ? (
            <>
              <Link href="/turnos" className="rounded-md bg-white px-5 py-2.5 font-medium text-teal-800 hover:bg-teal-50">
                Ver turnos
              </Link>
              {user.rol === "Paciente" && (
                <Link href="/turnos/nuevo" className="rounded-md border border-white px-5 py-2.5 font-medium hover:bg-teal-700">
                  Sacar turno
                </Link>
              )}
            </>
          ) : (
            <>
              <Link href="/registro" className="rounded-md bg-white px-5 py-2.5 font-medium text-teal-800 hover:bg-teal-50">
                Crear cuenta
              </Link>
              <Link href="/login" className="rounded-md border border-white px-5 py-2.5 font-medium hover:bg-teal-700">
                Ingresar
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {beneficios.map((b) => (
          <div key={b.titulo} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-teal-700">{b.titulo}</h2>
            <p className="mt-1 text-sm text-slate-600">{b.texto}</p>
          </div>
        ))}
      </section>
    </div>
  );
}