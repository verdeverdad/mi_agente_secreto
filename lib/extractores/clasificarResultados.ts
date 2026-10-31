export type ResultadoBrave = {
    titulo: string;
    url: string;
    descripcion: string;
};

export type ResultadoClasificado = ResultadoBrave & {
    tipo: "web_oficial" | "red_social" | "directorio" | "otro" | "posible_web";
    relevante: boolean;
    motivo: string;
};

const REDES_SOCIALES = [
    "facebook.com",
    "instagram.com",
    "linkedin.com",
    "twitter.com",
    "x.com",
    "tiktok.com",
    "youtube.com",
];

const DIRECTORIOS = [
    "1122.com.uy",
    "yelp.com",
    "qdq.com",
    "planetauruguay.com",
    "guiacomercial.uy",
];

function perteneceAlDominio(hostname: string, dominio: string) {
    return hostname === dominio || hostname.endsWith(`.${dominio}`);
}

export function clasificarResultados(
    resultados: ResultadoBrave[]
): ResultadoClasificado[] {
    return resultados.map((resultado) => {
        let hostname = "";

        try {
            hostname = new URL(resultado.url).hostname.toLowerCase();
        } catch {
            return {
                ...resultado,
                tipo: "otro",
                relevante: false,
                motivo: "La URL no es válida.",
            };
        }

        const redSocial = REDES_SOCIALES.find((dominio) =>
            perteneceAlDominio(hostname, dominio)
        );

        if (redSocial) {
            return {
                ...resultado,
                tipo: "red_social",
                relevante: true,
                motivo: `Perfil o página en ${redSocial}. Hay que comprobar que corresponda al negocio.`,
            };
        }

        const directorio = DIRECTORIOS.find((dominio) =>
            perteneceAlDominio(hostname, dominio)
        );

        if (directorio) {
            return {
                ...resultado,
                tipo: "directorio",
                relevante: true,
                motivo: `Resultado de un directorio (${directorio}). Puede aportar datos de contacto.`,
            };
        }

        return {
            ...resultado,
            tipo: "posible_web",
            relevante: true,
            motivo:
                "Sitio que podría pertenecer a un negocio. Hay que comprobar el nombre y la ubicación antes de asociarlo.",
        };
    });
}