"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { logout } from "@/app/actions/auth";

export default function Navbar() {
  const user = useAuth();
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  const links = [{ href: "/", label: "Inicio" }];
  if (user) {
    links.push({ href: "/turnos", label: "Turnos" });
    if (user.rol === "Paciente") links.push({ href: "/turnos/nuevo", label: "Sacar turno" });
    links.push({ href: "/mi-cuenta", label: "Mi cuenta" });
  }

  const linkClass = (href: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      pathname === href ? "bg-teal-50 text-teal-700" : "text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3"
        aria-label="Navegación principal"
      >
        <Link href="/" className="text-xl font-bold text-teal-700">
          Aurora
        </Link>

        <button
          type="button"
          className="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? "Cerrar" : "Menú"}
        </button>

        <div
          id="menu-principal"
          className={`${abierto ? "flex" : "hidden"} absolute left-0 right-0 top-14 z-10 flex-col gap-1 border-b border-slate-200 bg-white p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:p-0`}
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} onClick={() => setAbierto(false)}>
              {l.label}
            </Link>
          ))}

          {user ? (
            <div className="flex items-center gap-3 md:ml-4">
              <span className="text-sm text-slate-600">
                {user.nombre} · {user.rol}
              </span>
              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Cerrar sesión
                </button>
              </form>
            </div>
          ) : (
            <div className="flex items-center gap-2 md:ml-4">
              <Link href="/login" className={linkClass("/login")} onClick={() => setAbierto(false)}>
                Ingresar
              </Link>
              <Link
                href="/registro"
                className="rounded-md bg-teal-600 px-3 py-2 text-sm font-medium text-white hover:bg-teal-700"
                onClick={() => setAbierto(false)}
              >
                Registrarme
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}