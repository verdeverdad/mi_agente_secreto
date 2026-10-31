
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Falta configurar GEMINI_API_KEY." },
      { status: 500 }
    );
  }

  try {
    const { resultados } = await request.json();

    if (!Array.isArray(resultados) || resultados.length === 0) {
      return NextResponse.json(
        { error: "Tenés que enviar al menos un resultado." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const respuesta = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `
Analizá estos resultados de una búsqueda web para una aplicación
que busca potenciales clientes para servicios de desarrollo web,
accesibilidad y presencia digital.

Clasificá cada resultado en UNA de estas categorías:
- empresa: parece ser el sitio de una empresa individual.
- directorio: reúne varias empresas o profesionales.
- asociacion: representa una cámara, asociación o grupo empresarial.
- verificar: el sitio parece caído, roto o la información es insuficiente.
- irrelevante: no sirve para encontrar potenciales clientes.

No inventes datos. No supongas que una empresa puede pagar por un servicio
solo porque su web parece antigua. Usá únicamente la información recibida.

Devolvé un JSON con esta estructura:
{
  "analisis": [
    {
      "titulo": "título original",
      "url": "URL original",
      "categoria": "empresa",
      "motivo": "explicación breve",
      "investigar_web": true
    }
  ]
}

En "investigar_web", indicá true si vale la pena investigar esa página
más a fondo y false si no. Conservá el título y la URL originales.

Resultados:
${JSON.stringify(resultados)}
`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            analisis: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  titulo: { type: "STRING" },
                  url: { type: "STRING" },
                  categoria: {
                    type: "STRING",
                    enum: [
                      "empresa",
                      "directorio",
                      "asociacion",
                      "verificar",
                      "irrelevante",
                    ],
                  },
                  motivo: { type: "STRING" },
                  investigar_web: { type: "BOOLEAN" },
                },
                required: [
                  "titulo",
                  "url",
                  "categoria",
                  "motivo",
                  "investigar_web",
                ],
                propertyOrdering: [
                  "titulo",
                  "url",
                  "categoria",
                  "motivo",
                  "investigar_web",
                ],
              },
            },
          },
          required: ["analisis"],
        },
      },
    });

    const texto = respuesta.text;

    if (!texto) {
      throw new Error("Gemini no devolvió un resultado.");
    }

    return NextResponse.json(JSON.parse(texto));
  } catch (error) {
    console.error("Error al analizar resultados:", error);

    return NextResponse.json(
      { error: "No se pudieron analizar los resultados." },
      { status: 502 }
    );
  }
}
