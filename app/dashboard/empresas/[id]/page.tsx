import Link from "next/link";
import { empresas, etiquetasEstado } from "../../../../lib/empresas";
import { createClient } from "../../../../lib/supabase/server";
import type { Empresa, EstadoEmpresa } from "../../../../lib/empresas";
type ServicioEmpresa = {
  id: string;
  service_name: string;
  status: string;
  notes: string | null;
  proposed_amount: number | null;
  currency_code: string | null;
};

const etiquetasEstadoServicio: Record<string, string> = {
  to_evaluate: "Por evaluar",
  to_discuss: "Por conversar",
  proposal_sent: "Presupuesto enviado",
  accepted: "Aceptado",
  in_progress: "En curso",
  completed: "Completado",
  discarded: "Descartado",
};

const objetivos = [
  {
    nombre: "Presencia digital",
    detalle:
      "Visibilidad local, datos del negocio, perfiles sociales e identidad digital.",
    estado: "Por evaluar",
  },
  {
    nombre: "Creación o mejora del sitio web",
    detalle:
      "Evaluar necesidades, objetivos, experiencia de usuario y accesibilidad.",
    estado: "Por evaluar",
  },
  {
    nombre: "Mantenimiento y mejoras",
    detalle:
      "Posibles mejoras técnicas, actualizaciones y seguimiento del sitio.",
    estado: "Por evaluar",
  },
];

export default async function EmpresaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let empresa: Empresa | undefined = empresas.find(
    (item) => item.id === id
  );
  let serviciosEmpresa: ServicioEmpresa[] = [];
  // Los UUID corresponden a empresas guardadas en Supabase.
  // Los identificadores de texto siguen usando los datos de ejemplo.
  const esUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

  if (esUuid) {
    const supabase = await createClient();

    const { data: empresaDB, error } = await supabase
      .from("companies")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("Error al consultar la empresa:", error);
    }

    if (empresaDB) {
      const { data: serviciosDB, error: errorServicios } = await supabase
        .from("company_services")
        .select(
          "id, service_name, status, notes, proposed_amount, currency_code"
        )
        .eq("company_id", id)
        .order("created_at", { ascending: true });

      if (errorServicios) {
        console.error("Error al consultar los servicios:", errorServicios);
      } else {
        serviciosEmpresa = serviciosDB ?? [];
      }
      const { data: oportunidad, error: errorOportunidad } = await supabase
        .from("opportunities")
        .select("status, services, notes")
        .eq("company_id", id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (errorOportunidad) {
        console.error("Error al consultar la oportunidad:", errorOportunidad);
      }

      const estado = (
        oportunidad?.status ?? "pending"
      ) as EstadoEmpresa;

      empresa = {
        id: empresaDB.id,
        nombre: empresaDB.name,
        rubro: empresaDB.industry ?? "Rubro no identificado",
        ubicacion:
          [empresaDB.city, empresaDB.country].filter(Boolean).join(", ") ||
          "Ubicación no encontrada",
        telefono: empresaDB.phone ?? "No encontrado",
        email: empresaDB.email ?? "No encontrado",
        web: empresaDB.website_url ?? "No se encontró un sitio web propio",
        estado,
        servicio: oportunidad?.services?.join(", ") || "Por evaluar",
        descripcion:
          oportunidad?.notes ??
          empresaDB.description ??
          "Todavía no hay una descripción disponible.",
      };
    } else {
      empresa = undefined;
    }
  }

  if (!empresa) {
    return (
      <main className="container py-5">
        <h1 className="h3">Empresa no encontrada</h1>
        <Link href="/dashboard" className="btn btn-outline-primary mt-3">
          Volver al dashboard
        </Link>
      </main>
    );
  }

  const objetivosMostrar = esUuid
  ? serviciosEmpresa.map((servicio) => ({
      id: servicio.id,
      nombre: servicio.service_name,
      detalle: servicio.notes ?? "Todavía no hay notas para este servicio.",
      estado:
        etiquetasEstadoServicio[servicio.status] ?? servicio.status,
      importe:
        servicio.proposed_amount !== null
          ? `${servicio.proposed_amount} ${servicio.currency_code ?? ""}`.trim()
          : null,
    }))
  : objetivos.map((objetivo) => ({
      id: objetivo.nombre,
      nombre: objetivo.nombre,
      detalle: objetivo.detalle,
      estado: objetivo.estado,
      importe: null,
    }));

  return (
    <main className="container py-4 py-md-5">
      <Link
        href="/dashboard"
        className="text-decoration-none d-inline-block mb-4"
      >
        ← Volver a empresas
      </Link>

      <header className="card shadow-sm mb-4">
        <div className="card-body p-4">
          <p className="text-secondary small mb-2">FICHA DE EMPRESA</p>
          <h1 className="h2 mb-2">{empresa.nombre}</h1>
          <p className="text-secondary mb-3">
            {empresa.rubro} · {empresa.ubicacion}
          </p>
          <span className="badge text-bg-secondary">
            {etiquetasEstado[empresa.estado]}
          </span>
          <p className="mt-3 mb-0">{empresa.descripcion}</p>
        </div>
      </header>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <section className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h5 mb-3">Información del negocio</h2>

              <dl className="row mb-0">
                <dt className="col-sm-4 mb-1">Teléfono</dt>
                <dd className="col-sm-8">{empresa.telefono}</dd>

                <dt className="col-sm-4 mb-1">Correo electrónico</dt>
                <dd className="col-sm-8">{empresa.email}</dd>

                <dt className="col-sm-4 mb-1">Sitio web</dt>
                <dd className="col-sm-8">{empresa.web}</dd>
              </dl>

              <hr />

              <h2 className="h5 mb-3">Presencia digital</h2>
              <p className="text-secondary mb-0">
                Acá mostraremos los perfiles sociales, Google Maps, las
                fuentes consultadas y los hallazgos del agente.
              </p>
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-5">
          <section className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h5 mb-3">Objetivos y servicios</h2>

             <div className="d-flex flex-column gap-3">
  {objetivosMostrar.length > 0 ? (
    objetivosMostrar.map((objetivo, index) => (
      <article
        className="border rounded-3 p-3"
        key={objetivo.id}
      >
        <p className="text-secondary small mb-1">
          Servicio {index + 1}
        </p>

        <h3 className="h6">{objetivo.nombre}</h3>

        <p className="small mb-2">{objetivo.detalle}</p>

        <span className="badge text-bg-light border">
          {objetivo.estado}
        </span>

        {objetivo.importe && (
          <p className="small mt-2 mb-0">
            Importe propuesto: {objetivo.importe}
          </p>
        )}
      </article>
    ))
  ) : (
    <p className="text-secondary mb-0">
      Todavía no hay servicios registrados para esta empresa.
    </p>
  )}
</div>
            </div>
          </section>
        </div>
      </div>

      <section className="card shadow-sm mt-4">
        <div className="card-body p-4">
          <h2 className="h5 mb-3">Seguimiento comercial</h2>
          <p className="text-secondary">
            Más adelante incorporaremos el historial de contactos, las notas,
            los acuerdos y las próximas acciones.
          </p>
          <button type="button" className="btn btn-outline-primary" disabled>
            Registrar contacto (próximamente)
          </button>
        </div>
      </section>
    </main>
  );
}
