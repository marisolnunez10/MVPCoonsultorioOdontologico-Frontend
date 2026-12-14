"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { API_URL, TOKEN_COOKIE, errorMessage } from "@/lib/api";
import type { FormState } from "@/lib/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function postJson(path: string, body: unknown) {
  return fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
}

// JWT en cookie httpOnly: el JavaScript del navegador no puede leerla
async function guardarSesion(token: string) {
  const store = await cookies();
  store.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 2, // 2 horas, igual que el token
  });
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const values = { email };

  const fieldErrors: Record<string, string> = {};
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Ingresá un email válido";
  if (!password) fieldErrors.password = "La contraseña es obligatoria";
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };

  const res = await postJson("/api/auth/login", { email, password }).catch(() => null);
  if (!res) return { error: "No se pudo conectar con el servidor", values };
  if (!res.ok) {
    return { error: await errorMessage(res, "Email o contraseña incorrectos"), values };
  }

  const data = await res.json();
  await guardarSesion(data.token);
  revalidatePath("/", "layout");
  redirect("/mi-cuenta");
}

export async function registrar(_prev: FormState, formData: FormData): Promise<FormState> {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmar = String(formData.get("confirmar") ?? "");
  const values = { nombre, email };

  const fieldErrors: Record<string, string> = {};
  if (nombre.length < 2) fieldErrors.nombre = "Ingresá tu nombre";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Ingresá un email válido";
  if (password.length < 6) fieldErrors.password = "La contraseña debe tener al menos 6 caracteres";
  if (confirmar !== password) fieldErrors.confirmar = "Las contraseñas no coinciden";
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };

  const registro = await postJson("/api/auth/register", { nombre, email, password }).catch(() => null);
  if (!registro) return { error: "No se pudo conectar con el servidor", values };
  if (!registro.ok) {
    return { error: await errorMessage(registro, "No se pudo crear la cuenta"), values };
  }

  // Cuenta creada: inicia sesión directo
  const login = await postJson("/api/auth/login", { email, password }).catch(() => null);
  if (!login || !login.ok) redirect("/login");

  const data = await login.json();
  await guardarSesion(data.token);
  revalidatePath("/", "layout");
  redirect("/mi-cuenta");
}

export async function logout() {
  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  revalidatePath("/", "layout");
  redirect("/login");
}