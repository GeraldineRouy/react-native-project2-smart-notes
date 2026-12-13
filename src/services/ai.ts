import type { AiTextRequest } from "@/types/ai";
import { getMockText } from "@/services/mockAi";
import { getGeminiText } from "@/services/gemini";

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === "true";

/**
 * Single entry point to the AI: the rest of the app doesn't know
 * whether the answer comes from the mock or from Gemini.
 */
export async function generateText(request: AiTextRequest): Promise<string> {
  if (USE_MOCK) {
    return getMockText(request);
  }
  return getGeminiText(request);
}
