"use client";

import { useFormStatus } from "react-dom";

const estilos = {
  primary: "bg-teal-600 text-white hover:bg-teal-700",
  danger: "bg-red-600 text-white hover:bg-red-700",
  neutral: "bg-slate-200 text-slate-800 hover:bg-slate-300",
};

// Botón de un <form action={...}>: se deshabilita mientras se envía
export default function ActionButton({
  children,
  pendingText = "Procesando...",
  variant = "neutral",
}: {
  children: React.ReactNode;
  pendingText?: string;
  variant?: keyof typeof estilos;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`rounded-md px-3 py-1.5 text-sm font-medium transition disabled:opacity-60 ${estilos[variant]}`}
    >
      {pending ? pendingText : children}
    </button>
  );
}