import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

import { createClient } from "@/lib/supabase/server";
import {
  createConversation,
  getConversation,
} from "@/lib/chat/conversations";
import { saveMessage } from "@/lib/chat/messages";
import { generateConversationTitle } from "@/lib/chat/titles";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new Response("Unauthorized", { status: 401 });
    }

    const {
      messages,
      conversationId,
    }: {
      messages: any[];
      conversationId?: string;
    } = await req.json();

    let conversation;

    if (conversationId) {
      conversation = await getConversation(conversationId, user.id);
    }

    if (!conversation) {
      const firstMessage =
        messages.find((m) => m.role === "user")?.content ?? "New Chat";

      conversation = await createConversation(
        user.id,
        generateConversationTitle(firstMessage)
      );
    }

    const latestUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");

    if (latestUserMessage) {
      await saveMessage(
        conversation.id,
        "user",
        latestUserMessage.content
      );
    }

    const result = streamText({
      model: openai("gpt-5.5"),
      messages,
      onFinish: async ({ text }) => {
        await saveMessage(
          conversation.id,
          "assistant",
          text
        );
      },
    });

    return result.toDataStreamResponse({
      headers: {
        "x-conversation-id": conversation.id,
      },
    });
  } catch (error) {
    console.error(error);

    return new Response("Internal Server Error", {
      status: 500,
    });
  }
}