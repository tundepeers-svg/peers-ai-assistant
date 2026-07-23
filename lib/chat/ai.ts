import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

export async function generateResponse(messages: any[]) {
  return streamText({
    model: openai("gpt-5.5"),
    messages,
  });
}