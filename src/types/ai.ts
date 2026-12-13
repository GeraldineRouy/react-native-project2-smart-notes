export type AiAction = "summarize" | "fixSpelling" | "suggestTags";

// What the AI proposes. The "action" field tells which kind of result it is
// (TypeScript "discriminated union": checking `action` tells TypeScript which other fields exist).
export type AiSuggestion =
  | { action: "summarize"; text: string; wasTruncated: boolean }
  | { action: "fixSpelling"; text: string; wasTruncated: boolean }
  | { action: "suggestTags"; tags: string[]; wasTruncated: boolean };

// Everything the AI service needs to answer one request.
export type AiTextRequest = {
  action: AiAction;
  systemPrompt: string;
  userPrompt: string;
  expectJson: boolean;
  // The note text, used by the mock to build a believable fake answer.
  sourceText: string;
};
