import Link from "next/link";
import { redirect } from "next/navigation";
import RegistroForm from "@/components/RegistroForm";
import { getUser } from "@/lib/session";

export default async function RegistroPage() {
  if (await getUser()) redirect("/mi-cuenta");

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Crear cuenta</h1>
      <RegistroForm />
      <p className="mt-4 text-center text-sm text-slate-600">
        ¿Ya tenés cuenta?{" "}
        <Link href="/login" className="font-medium text-teal-700 hover:underline">
          Ingresá
        </Link>
      </p>
    </div>
  );
}