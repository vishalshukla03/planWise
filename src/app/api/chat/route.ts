import { GoogleGenAI } from "@google/genai";


console.log(
  "KEY EXISTS:",
  !!process.env.API_Key
);

console.log(
  "KEY PREFIX:",
  process.env.API_Key?.slice(0, 10)
);const ai = new GoogleGenAI({
  apiKey: process.env.API_Key!,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: message,
    });

    return Response.json({
      reply: response.text,
    });
  } catch (error: any) {
    console.error("Gemini Error:", error);

    return Response.json(
      {
        error: error?.message || String(error),
      },
      {
        status: 500,
      }
    );
  }
}