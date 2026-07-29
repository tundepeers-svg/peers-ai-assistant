import {
  streamText,
  isStepCount,
  createUIMessageStreamResponse,
  convertToModelMessages,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { model } from "@/lib/ai/core";
import { ChatService } from "@/lib/services/chat-service";
import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { tools } from "@/lib/ai/tools";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const service = new ChatService();

    const user = await service.getCurrentUser();

    const body = await req.json();

    const uiMessages: UIMessage[] = body.messages;
    const conversationId = body.conversationId;

    // Find the latest user message to extract text for conversation title
    const latestUserMessage = [...uiMessages]
      .reverse()
      .find((m) => m.role === "user");

    if (!latestUserMessage) {
      return Response.json(
        { error: "No user message found" },
        { status: 400 }
      );
    }

    // Extract text content from UIMessage (supports both content and parts formats)
    const messageContent =
      "content" in latestUserMessage
        ? typeof latestUserMessage.content === "string"
          ? latestUserMessage.content
          : Array.isArray(latestUserMessage.content)
            ? latestUserMessage.content
                .filter((part: any) => part.type === "text")
                .map((part: any) => part.text)
                .join("")
            : ""
        : "parts" in latestUserMessage
          ? latestUserMessage.parts
              .filter((part: any) => part.type === "text")
              .map((part: any) => part.text)
              .join("")
          : "";

    const conversation = await service.ensureConversation(
      user.id,
      conversationId,
      messageContent
    );

    await service.saveUserMessage(conversation.id, messageContent);

    console.log("===== STARTING STREAM =====");
    console.log("User message:", messageContent);
    console.log("Conversation ID:", conversation.id);

    // Convert UIMessage[] to ModelMessage[] using official AI SDK 7 helper
    // Remove 'id' field as required by convertToModelMessages signature
    const messagesWithoutId = uiMessages.map(({ id, ...rest }) => rest);
    const modelMessages = await convertToModelMessages(messagesWithoutId, {
      tools,
    });

    console.log("Converted messages:", modelMessages.length);
    console.log("===========================");

    const result = streamText({
      model,
      system: SYSTEM_PROMPT,
      messages: modelMessages,
      tools,
      stopWhen: isStepCount(5), // AI SDK 7: stop after 5 tool execution rounds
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

    // Convert TextStreamPart stream to UIMessageChunk stream
    const uiMessageStream = toUIMessageStream({
      stream: result.stream,
      tools,
    });

    // Return the stream with conversation ID in headers
    return createUIMessageStreamResponse({
      stream: uiMessageStream,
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