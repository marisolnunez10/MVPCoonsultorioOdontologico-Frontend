"use client";

import { useActionState } from "react";
import { crearTurno } from "@/app/actions/turnos";
import Field, { SelectField } from "./Field";
import { DOCTORES, ESPECIALIDADES } from "@/lib/constants";
import type { FormState } from "@/lib/types";

const initialState: FormState = {};

export default function NuevoTurnoForm({ hoy }: { hoy: string }) {
  const [state, formAction, isPending] = useActionState(crearTurno, initialState);

  return (
    <form action={formAction} noValidate className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {state.error && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <SelectField
        label="Especialidad"
        name="especialidad"
        options={ESPECIALIDADES}
        defaultValue={state.values?.especialidad}
        error={state.fieldErrors?.especialidad}
      />
      <SelectField
        label="Doctor"
        name="doctor"
        options={DOCTORES}
        defaultValue={state.values?.doctor}
        error={state.fieldErrors?.doctor}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Fecha"
          name="fecha"
          type="date"
          min={hoy}
          defaultValue={state.values?.fecha}
          error={state.fieldErrors?.fecha}
        />
        <Field
          label="Hora"
          name="hora"
          type="time"
          defaultValue={state.values?.hora}
          error={state.fieldErrors?.hora}
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          name="esUrgencia"
          defaultChecked={state.values?.esUrgencia === "on"}
          className="h-4 w-4 rounded border-slate-300"
        />
        Es una urgencia
      </label>
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60"
      >
        {isPending ? "Enviando..." : "Pedir turno"}
      </button>
    </form>
  );
}