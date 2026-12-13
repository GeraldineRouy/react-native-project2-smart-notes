import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Note } from "@/types/note";

const NOTES_STORAGE_KEY = "smart-notes/notes";

/**
 * Checks that an unknown value really looks like a Note,
 * so that corrupted or outdated data never crashes the app.
 */
function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const note = value as Record<string, unknown>;
  return (
    typeof note.id === "string" &&
    typeof note.title === "string" &&
    typeof note.content === "string" &&
    Array.isArray(note.tags) &&
    note.tags.every((tag) => typeof tag === "string") &&
    typeof note.createdAt === "string" &&
    typeof note.updatedAt === "string"
  );
}

/**
 * Reads the notes saved on the phone. Returns an empty list if there is nothing (first launch)
 * or if the saved data is unreadable.
 */
export async function loadNotes(): Promise<Note[]> {
  const savedText = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  if (savedText === null) {
    return [];
  }

  try {
    const savedValue: unknown = JSON.parse(savedText);
    if (!Array.isArray(savedValue)) {
      return [];
    }
    // Keep only the valid notes and ignore the broken ones.
    return savedValue.filter(isNote);
  } catch {
    return [];
  }
}

/**
 * Saves all the notes on the phone. AsyncStorage only stores text, hence JSON.stringify.
 */
export async function saveNotes(notes: Note[]): Promise<void> {
  await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}
