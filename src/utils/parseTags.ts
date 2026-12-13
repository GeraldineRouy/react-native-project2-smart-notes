const MAX_TAGS = 5;
const MAX_TAG_LENGTH = 30;

/**
 * Turns the AI answer (expected: a JSON array of strings) into a clean list of tags.
 * Throws an error with a readable message if the answer can't be used.
 */
export function parseTags(aiAnswer: string): string[] {
  // Some models wrap JSON in a Markdown code block: remove it.
  const cleanedAnswer = aiAnswer.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();

  let parsedValue: unknown;
  try {
    parsedValue = JSON.parse(cleanedAnswer);
  } catch {
    throw new Error("Réponse de l'IA illisible : les tags n'étaient pas au format JSON.");
  }

  if (!Array.isArray(parsedValue)) {
    throw new Error("Réponse de l'IA inattendue : une liste de tags était attendue.");
  }

  const tags = parsedValue
    .filter((value): value is string => typeof value === "string")
    .map((tag) => tag.trim().replace(/^#/, "").toLowerCase())
    .filter((tag) => tag !== "" && tag.length <= MAX_TAG_LENGTH);

  const uniqueTags = Array.from(new Set(tags)).slice(0, MAX_TAGS);

  if (uniqueTags.length === 0) {
    throw new Error("L'IA n'a proposé aucun tag utilisable.");
  }
  return uniqueTags;
}
