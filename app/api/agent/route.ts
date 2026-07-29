import { generateText, isStepCount } from "ai";
import { model } from "@/lib/ai/core";
import { tools } from "@/lib/ai/tools";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return Response.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = await generateText({
      model,
      prompt,
      tools,
      stopWhen: isStepCount(5), // AI SDK 7: stop after 5 tool execution rounds
    });

    return Response.json({
      success: true,
      text: result.text,
      toolCalls: result.toolCalls,
      toolResults: result.toolResults,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}