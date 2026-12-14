"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { apiFetch, errorMessage } from "@/lib/api";
import { getUser } from "@/lib/session";
import type { FormState } from "@/lib/types";

export async function crearTurno(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getUser();
  if (!user) redirect("/login");
  if (user.rol !== "Paciente") {
    return { error: "Solo los pacientes pueden sacar turnos desde esta pantalla" };
  }

  const especialidad = String(formData.get("especialidad") ?? "");
  const doctor = String(formData.get("doctor") ?? "");
  const fecha = String(formData.get("fecha") ?? "");
  const hora = String(formData.get("hora") ?? "");
  const esUrgencia = formData.get("esUrgencia") === "on";
  const values = { especialidad, doctor, fecha, hora, esUrgencia: esUrgencia ? "on" : "" };

  // Validación en el servidor (el navegador se puede manipular)
  const fieldErrors: Record<string, string> = {};
  if (!especialidad) fieldErrors.especialidad = "Elegí una especialidad";
  if (!doctor) fieldErrors.doctor = "Elegí un doctor";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) fieldErrors.fecha = "Elegí una fecha";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) fieldErrors.hora = "Elegí una hora válida";
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };

  const res = await apiFetch("/api/turnos", {
    method: "POST",
    body: JSON.stringify({ especialidad, doctor, fecha, hora, esUrgencia }),
  }).catch(() => null);

  if (!res) return { error: "No se pudo conectar con el servidor", values };
  if (res.status === 401) redirect("/login");
  if (!res.ok) return { error: await errorMessage(res, "No se pudo crear el turno"), values };

  revalidatePath("/turnos");
  revalidatePath("/mi-cuenta");
  redirect("/turnos?creado=1");
}

async function cambiarTurno(id: number, path: string, method: "PUT" | "DELETE") {
  const res = await apiFetch(path, { method });
  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error(await errorMessage(res, "No se pudo completar la acción"));

  revalidatePath("/turnos");
  revalidatePath(`/turnos/${id}`);
  revalidatePath("/mi-cuenta");
}

export async function confirmarTurno(id: number) {
  await cambiarTurno(id, `/api/turnos/${id}/confirmar`, "PUT");
}

export async function cancelarTurno(id: number) {
  await cambiarTurno(id, `/api/turnos/${id}/cancelar`, "PUT");
}

export async function eliminarTurno(id: number) {
  await cambiarTurno(id, `/api/turnos/${id}`, "DELETE");
  redirect("/turnos");
}