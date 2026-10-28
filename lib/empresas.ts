
export type EstadoEmpresa =
  | "pending"
  | "to_contact"
  | "budget_sent"
  | "completed";

export type Empresa = {
  id: string;
  nombre: string;
  rubro: string;
  ubicacion: string;
  telefono: string;
  email: string;
  web: string;
  estado: EstadoEmpresa;
  servicio: string;
  descripcion: string;
};

export const etiquetasEstado: Record<EstadoEmpresa, string> = {
  pending: "Pendiente",
  to_contact: "Para contactar",
  budget_sent: "Presupuesto enviado",
  completed: "Completada",
};

export const empresas: Empresa[] = [
  {
    id: "panaderia-esquina",
    nombre: "Panadería La Esquina",
    rubro: "Alimentación",
    ubicacion: "Colonia, Uruguay",
    telefono: "No encontrado",
    email: "No encontrado",
    web: "No se encontró un sitio web propio",
    estado: "pending",
    servicio: "Presencia digital",
    descripcion:
      "Revisar la visibilidad local, los datos de contacto y las redes sociales.",
  },
  {
    id: "estudio-ejemplo",
    nombre: "Estudio Ejemplo",
    rubro: "Servicios profesionales",
    ubicacion: "Montevideo, Uruguay",
    telefono: "No encontrado",
    email: "No encontrado",
    web: "Sitio web por investigar",
    estado: "to_contact",
    servicio: "Desarrollo web",
    descripcion:
      "Evaluar posibles mejoras de experiencia de usuario y accesibilidad.",
  },
  {
    id: "tienda-ejemplo",
    nombre: "Tienda Ejemplo",
    rubro: "Comercio",
    ubicacion: "Buenos Aires, Argentina",
    telefono: "No encontrado",
    email: "No encontrado",
    web: "Sitio web por investigar",
    estado: "budget_sent",
    servicio: "Accesibilidad web",
    descripcion:
      "Revisar la experiencia de compra y detectar posibles barreras de accesibilidad.",
  },
];
