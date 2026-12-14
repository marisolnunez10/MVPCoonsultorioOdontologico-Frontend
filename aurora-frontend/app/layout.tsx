import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Aurora · Consultorio Odontológico",
  description: "Gestión de turnos del consultorio odontológico Aurora",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();

  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <AuthProvider user={user}>
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}