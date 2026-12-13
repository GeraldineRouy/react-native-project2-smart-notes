export type Note = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  // Dates are stored as ISO strings (e.g. "2026-12-13T14:30:00.000Z") so they can be saved as JSON.
  createdAt: string;
  updatedAt: string;
};

// What the user types in the edit form.
export type NoteInput = {
  title: string;
  content: string;
};
