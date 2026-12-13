import type { Note } from "@/types/note";

/**
 * Lowercases a text and removes accents, so that "Éte" matches "été".
 */
export function normalizeText(text: string): string {
  const lowerCaseText = text.toLowerCase();
  if (typeof lowerCaseText.normalize !== "function") {
    return lowerCaseText;
  }
  // "NFD" splits "é" into "e" + an accent mark, then we remove the accent marks.
  return lowerCaseText.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/**
 * Keeps the notes whose title, content or tags contain the search text.
 * An empty search returns all the notes.
 */
export function filterNotes(notes: Note[], searchText: string): Note[] {
  const query = normalizeText(searchText.trim());
  if (query === "") {
    return notes;
  }

  return notes.filter((note) => {
    const searchableText = [note.title, note.content, ...note.tags].join(" ");
    return normalizeText(searchableText).includes(query);
  });
}
