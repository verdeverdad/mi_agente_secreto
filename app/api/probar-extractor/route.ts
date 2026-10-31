import { NextResponse } from "next/server";
import { leerPagina } from "@/lib/extractores/leerPagina";
import { extraerFichas } from "@/lib/extractores/extraerFichas";

export async function GET() {
    try {
        const pagina = await leerPagina(
            "https://1122.com.uy/rubro-zona/colonia-del-sacramento/estudios-contables/PRD1000450/Z05320"
        );
        const fichas = extraerFichas(pagina);

        const fichasDePrueba = fichas.slice(0, 5)

        const detalles = await Promise.all(
            fichasDePrueba.map(async (ficha) => {
                try {
                    const detalle = await leerPagina(ficha.url);

                    return {
                        nombreEncontrado: detalle.titulo,
                        url: ficha.url,
                        descripcion: detalle.descripcion,
                        telefonos: detalle.telefonos,
                        whatsapp: detalle.whatsapp,
                        ciudad: detalle.ciudad,
                        titulo: detalle.titulo,
                    };
                } catch (error) {
                    console.error("Error leyendo ficha:", ficha.url, error);

                    return {
                        nombreEncontrado: ficha.nombre,
                        url: ficha.url,
                        error: "No se pudo leer esta ficha",
                    };
                }
            })
        );

        return NextResponse.json({
            titulo: pagina.titulo,
            descripcion: pagina.descripcion,
            cantidadCaracteres: pagina.texto.length,
            cantidadEnlaces: pagina.enlaces.length,
            primerosEnlaces: pagina.enlaces.slice(0, 10),
            muestraTexto: pagina.texto.slice(0, 500),
            enlacesDeEmpresas: pagina.enlaces.filter((enlace) =>
                /estudio|contable|gestoria/i.test(enlace.texto)
            ),
            telefonos: pagina.telefonos,
            whatsapp: pagina.whatsapp,
            ciudad: pagina.ciudad,
            region: pagina.region,
            cantidadFichas: fichas.length,
            fichas: fichas.slice(0, 10),
            detalles,
                
        });
    } catch (error) {
        console.error("Error al probar el extractor:", error);

        return NextResponse.json(
            { error: "No se pudo leer la página." },
            { status: 500 }
        );
    }
}
