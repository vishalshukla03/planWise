import { GoogleGenerativeAI } from "@google/generative-ai"; 

const genAI = new GoogleGenerativeAI(process.env.API_Key!);

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash",
      systemInstruction: "You are a dedicated To-Do List and Productivity Assistant. " +
                         "Your ONLY job is to help users manage their tasks, deadlines, and due date. " +
                         "RULES: If the user asks about tasks, give advice. If they ask about anything " +
                         "unrelated (jokes, weather, coding), politely decline and redirect to tasks."
    });

    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    return Response.json({
      reply: text,
    });

  } catch (error: any) {
    console.error("Gemini Error:", error);

    return Response.json(
      {
        error: error?.message || "An error occurred while processing your request.",
      },
      {
        status: 500,
      }
    );
  }
}