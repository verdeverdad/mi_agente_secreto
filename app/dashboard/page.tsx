"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LogoutButton from "../logout-button";
import { etiquetasEstado } from "../../lib/empresas";
import { createClient } from "../../lib/supabase/client";

const secciones = [
  {
    estado: "pending",
    titulo: "Pendientes",
    descripcion: "Empresas en evaluación o esperando una respuesta.",
  },
  {
    estado: "to_contact",
    titulo: "Para contactar",
    descripcion: "Empresas con las que todavía tenés que comunicarte.",
  },
  {
    estado: "budget_sent",
    titulo: "Presupuestos enviados",
    descripcion: "Propuestas enviadas que están esperando una respuesta.",
  },
] as const;

const resumen = [
  { titulo: "Pendientes", estado: "pending" },
  { titulo: "Para contactar", estado: "to_contact" },
  { titulo: "Presupuestos enviados", estado: "budget_sent" },
  { titulo: "Completadas", estado: "completed" },
] as const;

export default function DashboardPage() {
  const [empresas, setEmpresas] = useState<any[]>([]);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const empresasFiltradas = empresas.filter((empresa) => {
    const texto = busqueda.trim().toLowerCase();

    return [
      empresa.nombre,
      empresa.rubro,
      empresa.ubicacion,
      empresa.servicio,
    ].some((dato) => dato.toLowerCase().includes(texto));
  });

  useEffect(() => {
  async function cargarEmpresas() {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("companies")
     .select(`
     id,
      name,
      industry,
       city,
      country,
      phone,
      email,
      website_url,
      description,
      opportunities (
    id,
    services,
    status,
    score,
    notes
  ),
    company_services (
    id,
    service_name,
    status,
    notes
  )
    `);

    if (error) {
      setError(error.message);
      setCargando(false);
      return;
    }

setEmpresas(
  (data ?? []).map((empresa) => {
    const oportunidad = empresa.opportunities?.[0];
    const servicios = empresa.company_services ?? [];

    return {
      id: empresa.id,
      nombre: empresa.name,
      rubro: empresa.industry ?? "Sin rubro",
      ubicacion: [empresa.city, empresa.country]
        .filter(Boolean)
        .join(", "),
      telefono: empresa.phone ?? "No encontrado",
      email: empresa.email ?? "No encontrado",
      web: empresa.website_url ?? "No se encontró un sitio web propio",
      estado: oportunidad?.status ?? "pending",
      servicio:
        servicios.map((servicio) => servicio.service_name).join(", ") ||
        oportunidad?.services?.join(", ") ||
        "Sin servicios definidos",
      descripcion: empresa.description ?? "",
    };
  })
);    setCargando(false);
  }

  cargarEmpresas();
}, []);

  return (
    <main className="container py-4 py-md-5">
      <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">
        <div>
          <p className="text-secondary mb-1">PANEL DE CONTROL</p>
          <h1 className="h2 mb-1">Agente Secreto</h1>
          <p className="text-secondary mb-0">
            Tus empresas y oportunidades comerciales.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link
            href="/dashboard/buscar"
            className="btn btn-outline-secondary"
          >
            Buscar empresas
          </Link>
          <LogoutButton />
        </div>
      </header>

      <section className="mb-5" aria-labelledby="resumen-titulo">
        <h2 id="resumen-titulo" className="h5 mb-3">
          Resumen de oportunidades
        </h2>

        <div className="row g-3">
          {resumen.map((item) => {
            const cantidad = empresas.filter(
              (empresa) => empresa.estado === item.estado
            ).length;

            return (
              <div className="col-6 col-xl-3" key={item.estado}>
                <article className="card h-100 shadow-sm">
                  <div className="card-body">
                    <p className="text-secondary small mb-2">
                      {item.titulo}
                    </p>
                    <p className="display-6 fw-semibold mb-0">
                      {cantidad}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mb-4">
        <label htmlFor="buscar-empresa" className="form-label">
          Buscar empresa
        </label>
        <input
          id="buscar-empresa"
          type="search"
          className="form-control"
          placeholder="Nombre, rubro, ubicación o servicio..."
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
        />
      </div>

      {secciones.map((seccion) => {
        const empresasSeccion = empresasFiltradas.filter(
          (empresa) => empresa.estado === seccion.estado
        );

        return (
          <section
            className="mb-5"
            key={seccion.estado}
            aria-labelledby={`seccion-${seccion.estado}`}
          >
            <div className="mb-3">
              <h2
                id={`seccion-${seccion.estado}`}
                className="h4 mb-1"
              >
                {seccion.titulo}
                <span className="badge text-bg-light border ms-2">
                  {empresasSeccion.length}
                </span>
              </h2>
              <p className="text-secondary small mb-0">
                {seccion.descripcion}
              </p>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle border">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Empresa</th>
                    <th scope="col">Ubicación</th>
                    <th scope="col">Servicio potencial</th>
                    <th scope="col">Estado</th>
                    <th scope="col">
                      <span className="visually-hidden">
                        Acciones
                      </span>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {empresasSeccion.map((empresa) => (
                    <tr key={empresa.id}>
                      <th scope="row">{empresa.nombre}</th>
                      <td>{empresa.ubicacion}</td>
                      <td>{empresa.servicio}</td>
                      <td>
                        <span className="badge text-bg-secondary">
                          {etiquetasEstado[empresa.estado]}
                        </span>
                      </td>
                      <td className="text-end">
                        <Link
                          href={`/dashboard/empresas/${empresa.id}`}
                          className="btn btn-sm btn-outline-primary"
                        >
                          Ver ficha
                        </Link>
                      </td>
                    </tr>
                  ))}

                  {empresasSeccion.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-secondary py-4">
                        No hay empresas en esta sección que coincidan
                        con la búsqueda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <section className="mb-4" aria-labelledby="completadas-titulo">
        <h2 id="completadas-titulo" className="h4 mb-1">
          Completadas
        </h2>
        <p className="text-secondary small mb-3">
          Trabajos terminados.
        </p>

        <div className="table-responsive">
          <table className="table table-hover align-middle border">
            <thead className="table-light">
              <tr>
                <th scope="col">Empresa</th>
                <th scope="col">Ubicación</th>
                <th scope="col">Servicio</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {empresasFiltradas
                .filter((empresa) => empresa.estado === "completed")
                .map((empresa) => (
                  <tr key={empresa.id}>
                    <th scope="row">{empresa.nombre}</th>
                    <td>{empresa.ubicacion}</td>
                    <td>{empresa.servicio}</td>
                    <td>
                      <Link
                        href={`/dashboard/empresas/${empresa.id}`}
                        className="btn btn-sm btn-outline-primary"
                      >
                        Ver ficha
                      </Link>
                    </td>
                  </tr>
                ))}

              {empresasFiltradas.filter(
                (empresa) => empresa.estado === "completed"
              ).length === 0 && (
                <tr>
                  <td colSpan={4} className="text-secondary py-3">
                    Todavía no hay trabajos completados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}