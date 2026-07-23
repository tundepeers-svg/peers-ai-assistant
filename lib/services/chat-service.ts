import { createClient } from "@/lib/supabase/server";
import { createConversation } from "@/lib/chat/conversations";
import { saveMessage } from "@/lib/chat/messages";
import { generateConversationTitle } from "@/lib/chat/titles";

export class ChatService {
  private supabasePromise = createClient();

  async getCurrentUser() {
    const supabase = await this.supabasePromise;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error("Unauthorized");
    }

    return user;
  }

  async ensureConversation(
    userId: string,
    conversationId: string | undefined,
    firstMessage: string
  ) {
    if (conversationId) {
      return {
        id: conversationId,
      };
    }

    return createConversation(
      userId,
      generateConversationTitle(firstMessage)
    );
  }

  async saveUserMessage(
    conversationId: string,
    content: string
  ) {
    return saveMessage(
      conversationId,
      "user",
      content
    );
  }

  async saveAssistantMessage(
    conversationId: string,
    content: string
  ) {
    return saveMessage(
      conversationId,
      "assistant",
      content
    );
  }
}