
import * as cheerio from "cheerio";

export async function leerPagina(url: string) {
    const respuesta = await fetch(url, {
        headers: {
            "User-Agent": "AgenteSecreto/1.0",
        },
        signal: AbortSignal.timeout(10000),
    });

    if (!respuesta.ok) {
        throw new Error(`La página respondió con estado ${respuesta.status}`);
    }

    const html = await respuesta.text();
    const $ = cheerio.load(html);

    // Quitamos elementos que no aportan contenido útil.
    $("script, style, noscript, iframe").remove();

    const titulo = $("title").text().trim();
    const descripcion =
        $('meta[name="description"]').attr("content")?.trim() ?? "";

    const telefonos = [
        ...new Set(
            $("a[href^='tel:']")
                .map((_, e) =>
                    ($(e).attr("href") ?? "").replace(/^tel:/, "").trim()
                )
                .get()
                .filter(Boolean)
        ),
    ];

    const whatsapp = $("a[href*='wa.me/'], a[href*='api.whatsapp.com/']")
        .map((_, elemento) => $(elemento).attr("href") ?? "")
        .get();

    const ciudad = $('meta[name="geo.placename"]')
        .attr("content")?.trim() ?? "";

    const region = $('meta[name="geo.region"]')
        .attr("content")?.trim() ?? "";

    const texto = $("body").text().replace(/\s+/g, " ").trim();

    const fechasPublicaciones = [
        ...new Set(
            $("[datetime]")
                .map((_, elemento) => $(elemento).attr("datetime") ?? "")
                .get()
                .filter((fecha) => {
                    return /^\d{4}-\d{2}-\d{2}/.test(fecha);
                })
        ),
    ];

    const enlaces = $("a[href]")
        .map((_, elemento) => {
            const enlace = $(elemento);

            return {
                texto: enlace.text().replace(/\s+/g, " ").trim(),
                url: enlace.attr("href") ?? "",
            };
        })
        .get()
        .filter((enlace) => enlace.texto && enlace.url);

    console.log("ENLACES DE LA FICHA:");

    $("a[href]").each((_, elemento) => {
        const enlace = $(elemento);

        console.log({
            texto: enlace.text().trim(),
            url: enlace.attr("href"),
        });
    });

    return {
        url,
        titulo,
        descripcion,
        texto,
        enlaces,
        telefonos,
        whatsapp,
        ciudad,
        region,
        fechasPublicaciones,
    };
}
