import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function GET() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Falta configurar GEMINI_API_KEY en .env.local" },
      { status: 500 }
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const respuesta = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents:
        "Respondé en español rioplatense con una sola frase: ¿Para qué podría servir una IA en una aplicación que busca potenciales clientes para servicios de desarrollo web y accesibilidad?",
    });

    return NextResponse.json({
      ok: true,
      respuesta: respuesta.text,
    });
  } catch (error) {
    console.error("Error al probar Gemini:", error);

    return NextResponse.json(
      { error: "No se pudo completar la prueba de Gemini." },
      { status: 502 }
    );
  }
}
