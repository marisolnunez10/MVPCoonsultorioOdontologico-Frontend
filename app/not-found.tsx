import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="text-5xl font-bold text-teal-700">404</p>
      <h1 className="mt-2 text-xl font-semibold">No encontramos lo que buscabas</h1>
      <p className="mt-1 text-slate-600">La página no existe o el turno ya no está disponible.</p>
      <Link href="/" className="mt-6 inline-block rounded-md bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700">
        Volver al inicio
      </Link>
    </div>
  );
}