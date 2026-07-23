import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

import { ChatService } from "@/lib/services/chat-service";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const service = new ChatService();

    const user = await service.getCurrentUser();

    const {
      messages,
      conversationId,
    }: {
      messages: { role: string; content: string }[];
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

    const conversation = await service.ensureConversation(
      user.id,
      conversationId,
      latestUserMessage.content
    );

    await service.saveUserMessage(
      conversation.id,
      latestUserMessage.content
    );

    const result = await generateText({
      model: openai("gpt-5.5"),
      messages,
    });

    await service.saveAssistantMessage(
      conversation.id,
      result.text
    );

    return Response.json({
      id: crypto.randomUUID(),
      role: "assistant",
      content: result.text,
      conversationId: conversation.id,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}