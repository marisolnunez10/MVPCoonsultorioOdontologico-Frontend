export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
  success?: string;
};

export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  rol?: string;
};

export type Turno = {
  id: string;
  fecha: string;
  hora: string;
  servicio: string;
  estado: string;
  profesional?: string;
};

export type Rol = "paciente" | "profesional" | "doctor";
export type User = Usuario;