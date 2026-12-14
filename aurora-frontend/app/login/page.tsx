import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { getUser } from "@/lib/session";

export default async function LoginPage() {
  if (await getUser()) redirect("/mi-cuenta");

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Iniciar sesión</h1>
      <LoginForm />
      <p className="mt-4 text-center text-sm text-slate-600">
        ¿No tenés cuenta?{" "}
        <Link href="/registro" className="font-medium text-teal-700 hover:underline">
          Registrate
        </Link>
      </p>
    </div>
  );
}