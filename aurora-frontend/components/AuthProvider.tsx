"use client";

import { createContext, useContext } from "react";
import type { User } from "@/lib/types";

// Estado global: el usuario logueado, disponible en cualquier componente de cliente
const AuthContext = createContext<User | null>(null);

export function AuthProvider({
  user,
  children,
}: {
  user: User | null;
  children: React.ReactNode;
}) {
  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}