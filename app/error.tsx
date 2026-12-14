"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-20 text-center" role="alert">
      <h1 className="text-xl font-semibold">Algo salió mal</h1>
      <p className="mt-1 text-slate-600">{error.message || "Ocurrió un error inesperado."}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-md bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700"
      >
        Reintentar
      </button>
    </div>
  );
}