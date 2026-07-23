export function generateConversationTitle(firstMessage: string) {
  const cleaned = firstMessage.trim();

  if (cleaned.length <= 50) {
    return cleaned;
  }

  return cleaned.substring(0, 50) + "...";
}