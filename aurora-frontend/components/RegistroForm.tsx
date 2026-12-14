"use client";

import { useActionState } from "react";
import { registrar } from "@/app/actions/auth";
import Field from "./Field";
import type { FormState } from "@/lib/types";

const initialState: FormState = {};

export default function RegistroForm() {
  const [state, formAction, isPending] = useActionState(registrar, initialState);

  return (
    <form action={formAction} noValidate className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {state.error && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <Field
        label="Nombre y apellido"
        name="nombre"
        autoComplete="name"
        defaultValue={state.values?.nombre}
        error={state.fieldErrors?.nombre}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        error={state.fieldErrors?.email}
      />
      <Field
        label="Contraseña"
        name="password"
        type="password"
        autoComplete="new-password"
        error={state.fieldErrors?.password}
      />
      <Field
        label="Repetir contraseña"
        name="confirmar"
        type="password"
        autoComplete="new-password"
        error={state.fieldErrors?.confirmar}
      />
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60"
      >
        {isPending ? "Creando cuenta..." : "Crear cuenta"}
      </button>
    </form>
  );
}