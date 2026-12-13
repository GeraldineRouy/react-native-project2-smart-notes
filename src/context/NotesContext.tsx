import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import type { Note, NoteInput } from "@/types/note";
import { createId } from "@/utils/createId";
import { loadNotes, saveNotes } from "@/services/storage";

type NotesContextValue = {
  notes: Note[];
  isLoaded: boolean;
  getNote: (id: string) => Note | undefined;
  addNote: (input: NoteInput) => Note;
  updateNote: (id: string, changes: Partial<Pick<Note, "title" | "content" | "tags">>) => void;
  deleteNote: (id: string) => void;
};

const NotesContext = createContext<NotesContextValue | null>(null);

/**
 * Holds the notes above all the screens, so that every screen reads and changes the same list.
 * (Angular equivalent: a service provided in root.)
 */
export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. When the app starts: read the saved notes once.
  useEffect(() => {
    loadNotes()
      .then((savedNotes) => setNotes(savedNotes))
      .catch((error) => console.error("Could not load the notes:", error))
      .finally(() => setIsLoaded(true));
  }, []);

  // 2. Every time the notes change: save them, but only once the saved notes have been loaded.
  useEffect(() => {
    if (!isLoaded) {
      return;
    }
    saveNotes(notes).catch((error) => console.error("Could not save the notes:", error));
  }, [notes, isLoaded]);

  const getNote = (id: string) => notes.find((note) => note.id === id);

  const addNote = (input: NoteInput) => {
    const now = new Date().toISOString();
    const newNote: Note = {
      id: createId(),
      title: input.title,
      content: input.content,
      tags: [],
      createdAt: now,
      updatedAt: now,
    };
    setNotes((previousNotes) => [newNote, ...previousNotes]);
    return newNote;
  };

  const updateNote = (id: string, changes: Partial<Pick<Note, "title" | "content" | "tags">>) => {
    const now = new Date().toISOString();
    setNotes((previousNotes) =>
      previousNotes.map((note) => (note.id === id ? { ...note, ...changes, updatedAt: now } : note)),
    );
  };

  const deleteNote = (id: string) => {
    setNotes((previousNotes) => previousNotes.filter((note) => note.id !== id));
  };

  return (
    <NotesContext.Provider value={{ notes, isLoaded, getNote, addNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
}

/**
 * Hook used by the screens to access the notes.
 */
export function useNotes(): NotesContextValue {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotes must be used inside a NotesProvider.");
  }
  return context;
}
