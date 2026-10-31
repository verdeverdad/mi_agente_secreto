import { clasificarResultados } from "@/lib/extractores/clasificarResultados";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const apiKey = process.env.BRAVE_SEARCH_API_KEY;

    if (!apiKey) {
        return NextResponse.json(
            { error: "Falta configurar la clave de Brave." },
            { status: 500 }
        );
    }

    const url = new URL("https://api.search.brave.com/res/v1/web/search");
    
    const consulta =
        new URL(request.url).searchParams.get("q")?.trim() ||
        "estudios contables de Colonia del Sacramento";

    url.searchParams.set("q", consulta);
    url.searchParams.set("count", "20");

    try {
        const respuesta = await fetch(url, {
            headers: {
                Accept: "application/json",
                "X-Subscription-Token": apiKey,
            },
            cache: "no-store",
        });

        if (!respuesta.ok) {
            console.error("Brave devolvió el estado:", respuesta.status);

            return NextResponse.json(
                {
                    error: "Brave no pudo completar la búsqueda.",
                    codigo: respuesta.status,
                },
                { status: respuesta.status }
            );
        }

        const datos = await respuesta.json();

        const resultados = (datos.web?.results ?? []).map(
            (resultado: {
                title?: string;
                url?: string;
                description?: string;
            }) => ({
                titulo: resultado.title ?? "Sin título",
                url: resultado.url ?? "",
                descripcion: resultado.description ?? "",
            })
        );

const resultadosClasificados = clasificarResultados(resultados);

return NextResponse.json({
  resultados: resultadosClasificados,
});    } catch (error) {
        console.error("Error al conectar con Brave:", error);

        return NextResponse.json(
            { error: "No se pudo conectar con Brave." },
            { status: 502 }
        );
    }
}
