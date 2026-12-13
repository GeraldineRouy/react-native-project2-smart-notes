import { useState } from "react";
import type { Note } from "@/types/note";
import type { AiAction, AiSuggestion } from "@/types/ai";
import { runNoteAiAction } from "@/services/noteAi";

/**
 * Custom hook: groups everything the detail screen needs to run AI actions
 * (loading, error, suggestion, retry), to keep the screen short.
 */
export function useNoteAi() {
  const [runningAction, setRunningAction] = useState<AiAction | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<AiSuggestion | null>(null);
  const [lastRequest, setLastRequest] = useState<{ action: AiAction; note: Note } | null>(null);

  const run = async (action: AiAction, note: Note) => {
    setLastRequest({ action, note });
    setRunningAction(action);
    setErrorMessage(null);
    setSuggestion(null);
    try {
      setSuggestion(await runNoteAiAction(action, note));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Une erreur inattendue est survenue.");
    } finally {
      setRunningAction(null);
    }
  };

  const retry = () => {
    if (lastRequest) {
      run(lastRequest.action, lastRequest.note);
    }
  };

  const dismiss = () => {
    setSuggestion(null);
    setErrorMessage(null);
  };

  return { runningAction, errorMessage, suggestion, run, retry, dismiss };
}
