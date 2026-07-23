import { createClient } from "@/lib/supabase/server";

export async function createConversation(
  userId: string,
  title = "New Chat"
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("conversations")
    .insert({
      user_id: userId,
      title,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getConversation(
  conversationId: string,
  userId: string
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("conversations")
    .select("*")
    .eq("id", conversationId)
    .eq("user_id", userId)
    .single();

  if (error) {
    return null;
  }

  return data;
}