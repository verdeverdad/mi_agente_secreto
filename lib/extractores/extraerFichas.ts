
import type { leerPagina } from "./leerPagina";

type PaginaLeida = Awaited<ReturnType<typeof leerPagina>>;

export function extraerFichas(pagina: PaginaLeida) {
  const origen = new URL(pagina.url);
  const fichas = new Map<
    string,
    { nombre: string; url: string }
  >();

  for (const enlace of pagina.enlaces) {
    try {
      const destino = new URL(enlace.url, origen);

      // Solo aceptamos fichas /local/ del mismo dominio.
      if (
        destino.origin !== origen.origin ||
        !destino.pathname.startsWith("/local/")
      ) {
        continue;
      }

      fichas.set(destino.href, {
        nombre: enlace.texto,
        url: destino.href,
      });
    } catch {
      // Ignoramos enlaces que no sean URLs válidas.
    }
  }

  return Array.from(fichas.values());
}
