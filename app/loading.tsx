export default function Loading() {
  return (
    <div className="flex items-center justify-center gap-3 py-20 text-slate-500" role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
      Cargando...
    </div>
  );
}