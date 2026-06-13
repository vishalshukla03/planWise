import { GoogleGenerativeAI } from "@google/generative-ai";
import { tools } from "@/lib/geminiTools";
import { executeFunction } from "@/lib/executeFunction";

const genAI = new GoogleGenerativeAI(
  process.env.API_Key!
);

export async function POST(req: Request) {
  try {
    const {
      message,
      userName,
      currentTasks,
    } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash",
      systemInstruction: `
You are a Todo Assistant.

User: ${userName}

Current Tasks:
${JSON.stringify(currentTasks)}

Rules:
- Only discuss task management.
- Use tools whenever task operations are requested.
- Refuse unrelated topics.
- Keep responses concise.
`,
    });

    const result = await model.generateContent(message);

    const response = result.response;

    const functionCall =
      response.functionCalls()?.[0];

    if (functionCall) {
      const functionResult =
        await executeFunction(
          functionCall.name,
          functionCall.args,
          currentTasks
        );

      return Response.json({
        reply: generateSuccessMessage(
          functionCall.name,
          functionResult
        ),
        action: "refresh_tasks",
      });
    }

    return Response.json({
      reply: response.text(),
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    return Response.json(
      {
        error: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}

function generateSuccessMessage(
  functionName: string,
  result: any
) {
  switch (functionName) {
    case "add_task":
      return `✅ Task "${result.task.title}" created successfully.`;

    case "delete_task":
      return "🗑️ Task deleted successfully.";

    case "get_tasks":
      return `You currently have ${result.tasks.length} tasks.`;

    default:
      return "Action completed successfully.";
  }
}