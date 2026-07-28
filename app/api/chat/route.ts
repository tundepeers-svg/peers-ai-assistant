import { streamText, CoreMessage } from "ai";
import { model } from "@/lib/ai/core";
import { ChatService } from "@/lib/services/chat-service";
import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { tools } from "@/lib/ai/tools";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const service = new ChatService();

    const user = await service.getCurrentUser();

    const {
      messages,
      conversationId,
    }: {
      messages: CoreMessage[];
      conversationId?: string;
    } = await req.json();

    const latestUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");

    if (!latestUserMessage) {
      return Response.json(
        { error: "No user message found" },
        { status: 400 }
      );
    }

    const messageContent =
      typeof latestUserMessage.content === "string"
        ? latestUserMessage.content
        : latestUserMessage.content
            .map((part) => (part.type === "text" ? part.text : ""))
            .join("");

    const conversation = await service.ensureConversation(
      user.id,
      conversationId,
      messageContent
    );

    await service.saveUserMessage(conversation.id, messageContent);

    console.log("===== STARTING STREAM =====");
    console.log("User message:", messageContent);
    console.log("Conversation ID:", conversation.id);

    // Log the exact JSON schema for sendGmail tool
    console.log("\n===== SEND GMAIL TOOL SCHEMA =====");
    const sendGmailTool = tools.sendGmail;
    console.log("Tool object keys:", Object.keys(sendGmailTool));

    // Convert the Zod schema to JSON Schema (same way AI SDK does it)
    if (sendGmailTool.parameters) {
      try {
        // Import zod-to-json-schema to see what gets generated
        const { zodToJsonSchema } = await import("zod-to-json-schema");
        const jsonSchema = zodToJsonSchema(sendGmailTool.parameters, "sendGmailParams");
        console.log("Generated JSON Schema for sendGmail:");
        console.log(JSON.stringify(jsonSchema, null, 2));

        if (jsonSchema.definitions?.sendGmailParams) {
          console.log("\nExtracted sendGmailParams schema:");
          console.log(JSON.stringify(jsonSchema.definitions.sendGmailParams, null, 2));
        }
      } catch (error) {
        console.error("Failed to convert schema:", error);
      }
    }
    console.log("===========================\n");

    const result = streamText({
      model,
      system: SYSTEM_PROMPT,
      messages,
      tools,
      maxSteps: 5,
      onError: (error) => {
        console.error("STREAM ERROR:", error);
      },
      onFinish: async ({ text }) => {
        await service.saveAssistantMessage(conversation.id, text);
        console.log("===== AI RESULT SAVED =====");
        console.log(text);
      },
    });

    console.log("===== STREAM CREATED, RETURNING RESPONSE =====");

    // Return the stream with conversation ID in headers
    return result.toDataStreamResponse({
      headers: {
        "X-Conversation-Id": conversation.id,
      },
    });
  } catch (error) {
    console.error("API CHAT ERROR:", error);

    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}