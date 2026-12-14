import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { apiFetch, getToken } from "./api";
import type { Rol, User } from "./types";

// Usuario logueado (pregunta a la API con el token). cache() evita repetir el pedido en un mismo render.
export const getUser = cache(async (): Promise<User | null> => {
  const token = await getToken();
  if (!token) return null;
  try {
    const res = await apiFetch("/api/auth/me");
    if (!res.ok) return null;
    return (await res.json()) as User;
  } catch {
    return null;
  }
});

// Para rutas protegidas: sin sesión va a /login; con rol incorrecto va a /mi-cuenta
export async function requireUser(roles?: Rol[]) {
  const user = await getUser();
  if (!user) redirect("/login");
  if (roles && !roles.includes(user.rol as Rol)) redirect("/mi-cuenta");
  return user;
}