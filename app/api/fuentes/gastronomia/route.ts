
import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";

export const runtime = "nodejs";

export async function GET() {
  const pdfUrl =
    "https://www.colonia.gub.uy/turismo/uploads/servicios/gastronomia.pdf";

  try {
    const respuesta = await fetch(pdfUrl, {
      cache: "no-store",
    });

    if (!respuesta.ok) {
      return NextResponse.json(
        { error: "No se pudo descargar el PDF." },
        { status: 502 }
      );
    }

    const archivo = await respuesta.arrayBuffer();
    const pdf = await getDocumentProxy(new Uint8Array(archivo));

    const { totalPages, text } = await extractText(pdf, {
      mergePages: true,
    });

    const lineas = text
      .split("\n")
      .map((linea) => linea.trim())
      .filter(Boolean);

    const inicio = lineas.findIndex((linea) =>
      linea.includes("RESTAURANTES EN COLONIA DEL SACRAMENTO")
    );

    if (inicio === -1) {
      return NextResponse.json(
        { error: "No se encontró la sección de restaurantes." },
        { status: 422 }
      );
    }

    const fin = lineas.findIndex(
      (linea, indice) =>
        indice > inicio && linea.startsWith("ROTISERÍAS")
    );

    const filas = lineas.slice(
      inicio + 2,
      fin === -1 ? lineas.length : fin
    );

    const filasUnidas: string[] = [];
    let filaPendiente = "";

    for (const linea of filas) {
      filaPendiente = `${filaPendiente} ${linea}`.trim();

      const terminaRegistro =
        /(?:\d{4}\s?\d{4}|\d{8,9}|--)\s+(?:Web|--)$/.test(
          filaPendiente
        );

      if (terminaRegistro) {
        filasUnidas.push(filaPendiente);
        filaPendiente = "";
      }
    }

    if (filaPendiente) {
      filasUnidas.push(filaPendiente);
    }

    const restaurantes = filasUnidas.map((linea) => {
      const partes = linea.match(
        /^(.*?)\s+(\d{4}\s?\d{4}|\d{8,9}|--)\s+(Web|--)$/
      );

      if (!partes) {
        return {
          textoOriginal: linea,
          requiereRevision: true,
        };
      }

      return {
        nombreYDireccion: partes[1].trim(),
        telefono:
          partes[2] === "--"
            ? null
            : partes[2].replace(/\s+/g, ""),
        tieneWebIndicada: partes[3] === "Web",
        requiereRevision: false,
      };
    });

    return NextResponse.json({
      fuente: pdfUrl,
      paginas: totalPages,
      cantidad: restaurantes.length,
      restaurantes,
    });
  } catch (error) {
    console.error("Error al procesar el PDF:", error);

    return NextResponse.json(
      { error: "No se pudo procesar el PDF." },
      { status: 500 }
    );
  }
}

