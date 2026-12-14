import "server-only";
import { apiFetch, errorMessage } from "./api";
import type { Turno, User } from "./types";

async function leerLista(path: string): Promise<Turno[]> {
  const res = await apiFetch(path);
  if (!res.ok) {
    throw new Error(await errorMessage(res, "No se pudieron cargar los turnos"));
  }
  return res.json();
}

// Paciente: sus turnos. Secretaria y Doctor: todos.
export function getTurnos(user: User) {
  return leerLista(user.rol === "Paciente" ? "/api/turnos/mis-turnos" : "/api/turnos");
}

// Resumen para /mi-cuenta según el rol
export function getResumen(user: User) {
  const path =
    user.rol === "Paciente"
      ? "/api/turnos/mis-turnos"
      : user.rol === "Secretaria"
        ? "/api/turnos/dia"
        : "/api/turnos/mi-agenda";
  return leerLista(path);
}

export async function getTurno(id: number): Promise<Turno | null> {
  const res = await apiFetch(`/api/turnos/${id}`);
  if (res.status === 404 || res.status === 403) return null;
  if (!res.ok) throw new Error(await errorMessage(res, "No se pudo cargar el turno"));
  return res.json();
}