
"use client";

import { useState } from "react";
import Link from "next/link";

type Resultado = {
  titulo: string;
  url: string;
  descripcion: string;
  tipo: "web_oficial" | "red_social" | "directorio" | "otro" | "posible_web";
  relevante: boolean;
  motivo: string;
};

export default function BuscarPage() {
  const [consulta, setConsulta] = useState("");
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function buscarEmpresas() {
    if (!consulta.trim()) return;

    setCargando(true);
    setError("");
    setResultados([]);

    try {
      const respuesta = await fetch(
        `/api/buscar?q=${encodeURIComponent(consulta)}`
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || "No se pudo realizar la búsqueda.");
      }

      setResultados(datos.resultados ?? []);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado."
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="container py-4 py-md-5">
      <header className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <p className="text-secondary mb-1">INVESTIGACIÓN</p>
          <h1 className="h2 mb-1">Buscar empresas</h1>
          <p className="text-secondary mb-0">
            Encontrá negocios y oportunidades.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="btn btn-outline-secondary"
        >
          Volver al dashboard
        </Link>
      </header>

      <section className="mb-5">
        <label htmlFor="consulta" className="form-label">
          ¿Qué empresas estás buscando?
        </label>

        <div className="d-flex flex-column flex-md-row gap-2">
          <input
            id="consulta"
            type="search"
            className="form-control"
            placeholder="Ej. estudios contables en Colonia"
            value={consulta}
            onChange={(evento) => setConsulta(evento.target.value)}
            onKeyDown={(evento) => {
              if (evento.key === "Enter") buscarEmpresas();
            }}
          />

          <button
            className="btn btn-primary px-4"
            onClick={buscarEmpresas}
            disabled={cargando || !consulta.trim()}
          >
            {cargando ? "Buscando..." : "Buscar"}
          </button>
        </div>
      </section>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {cargando && (
        <p className="text-secondary">Buscando resultados...</p>
      )}

      {!cargando && resultados.length > 0 && (
        <section>
          <h2 className="h5 mb-3">
            Resultados encontrados: {resultados.length}
          </h2>

          <div className="row g-3">
            {resultados.map((resultado, indice) => (
              <div className="col-12" key={`${resultado.url}-${indice}`}>
                <article className="card shadow-sm">
                  <div className="card-body">
                    <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                      <span className="badge text-bg-secondary">
                        {resultado.tipo.replaceAll("_", " ")}
                      </span>

                      <span className="small text-secondary">
                        {resultado.relevante
                          ? "Relevante"
                          : "No relevante"}
                      </span>
                    </div>

                    <h3 className="h5">
                      {resultado.titulo}
                    </h3>

                    <p className="text-secondary">
                      {resultado.descripcion || "Sin descripción disponible."}
                    </p>

                    <p className="small text-secondary">
                      {resultado.motivo}
                    </p>

                    <a
                      href={resultado.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary"
                    >
                      Visitar fuente
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>
      )}

      {!cargando && consulta && resultados.length === 0 && !error && (
        <p className="text-secondary">
          No se encontraron resultados. Probá con otra búsqueda.
        </p>
      )}
    </main>
  );
}
