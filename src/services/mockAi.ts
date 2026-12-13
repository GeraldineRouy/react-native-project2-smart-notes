import type { AiTextRequest } from "@/types/ai";

const MOCK_DELAY_MS = 1200;

// Requests that already made the mock fail once, so that "Réessayer" succeeds.
const alreadyFailedRequests = new Set<string>();

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function mockSummary(text: string): string {
  const firstSentence = text.split(/[.!?]\s/)[0] ?? text;
  const shortened = firstSentence.length > 150 ? `${firstSentence.slice(0, 150)}…` : firstSentence;
  return `(Résumé simulé) ${shortened}`;
}

function mockSpellingFix(text: string): string {
  return text
    .replace(/[ \t]{2,}/g, " ") // double spaces
    .replace(/\s+([,.])/g, "$1") // space before a comma or a period
    .replace(/(^|[.!?]\s+)([a-zà-ÿ])/g, (_match, before: string, letter: string) => before + letter.toUpperCase()); // capital letter at the start of a sentence
}

function mockTags(text: string): string {
  const words = text
    .toLowerCase()
    .split(/[^a-zà-ÿ]+/)
    .filter((word) => word.length > 5);
  const tags = Array.from(new Set(["note", ...words])).slice(0, 3);
  // Returned as JSON text, exactly like the real API, so the same validation code is used.
  return JSON.stringify(tags);
}

/**
 * Simulates an AI answer: waits a bit, then returns a fake but believable result.
 * If the note contains "error", the first attempt fails on purpose, to test error handling.
 */
export async function getMockText(request: AiTextRequest): Promise<string> {
  await wait(MOCK_DELAY_MS);

  const requestKey = `${request.action}:${request.sourceText}`;
  if (request.sourceText.toLowerCase().includes("error") && !alreadyFailedRequests.has(requestKey)) {
    alreadyFailedRequests.add(requestKey);
    throw new Error("Erreur simulée : le service d'IA est injoignable.");
  }

  switch (request.action) {
    case "summarize":
      return mockSummary(request.sourceText);
    case "fixSpelling":
      return mockSpellingFix(request.sourceText);
    case "suggestTags":
      return mockTags(request.sourceText);
  }
}
