import type { Note } from "@/types/note";
import type { AiAction, AiSuggestion } from "@/types/ai";
import { generateText } from "@/services/ai";
import { buildFixSpellingPrompt, buildSuggestTagsPrompt, buildSummarizePrompt, SYSTEM_PROMPT } from "@/services/prompts";
import { parseTags } from "@/utils/parseTags";

// Very long notes are cut, to limit the cost and the response time.
export const MAX_NOTE_LENGTH = 6000;

function getNoteText(note: Note): { text: string; wasTruncated: boolean } {
  const fullText = [note.title, note.content].filter((part) => part.trim() !== "").join("\n\n");
  if (fullText.length <= MAX_NOTE_LENGTH) {
    return { text: fullText, wasTruncated: false };
  }
  return { text: fullText.slice(0, MAX_NOTE_LENGTH), wasTruncated: true };
}

/**
 * Runs one AI action on a note and returns a suggestion that the user will accept or refuse.
 */
export async function runNoteAiAction(action: AiAction, note: Note): Promise<AiSuggestion> {
  if (action === "fixSpelling") {
    // Only the content is corrected (the title is kept as is).
    const wasTruncated = note.content.length > MAX_NOTE_LENGTH;
    const sourceText = note.content.slice(0, MAX_NOTE_LENGTH);
    const text = await generateText({
      action,
      systemPrompt: SYSTEM_PROMPT,
      userPrompt: buildFixSpellingPrompt(sourceText),
      expectJson: false,
      sourceText,
    });
    return { action, text, wasTruncated };
  }

  const { text: sourceText, wasTruncated } = getNoteText(note);

  if (action === "summarize") {
    const text = await generateText({
      action,
      systemPrompt: SYSTEM_PROMPT,
      userPrompt: buildSummarizePrompt(sourceText),
      expectJson: false,
      sourceText,
    });
    return { action, text, wasTruncated };
  }

  const answer = await generateText({
    action,
    systemPrompt: SYSTEM_PROMPT,
    userPrompt: buildSuggestTagsPrompt(sourceText),
    expectJson: true,
    sourceText,
  });
  return { action, tags: parseTags(answer), wasTruncated };
}
