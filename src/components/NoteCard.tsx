import { Pressable, StyleSheet, Text } from "react-native";
import type { Note } from "@/types/note";
import { formatDate } from "@/utils/formatDate";
import { colors } from "@/constants/colors";

type NoteCardProps = {
  note: Note;
  onPress: () => void;
};

export default function NoteCard({ note, onPress }: NoteCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Ouvrir la note ${note.title || "sans titre"}`}
    >
      <Text style={styles.title} numberOfLines={1}>
        {note.title || "Sans titre"}
      </Text>
      <Text style={styles.excerpt} numberOfLines={2}>
        {note.content || "(note vide)"}
      </Text>
      <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 15,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.text,
  },
  excerpt: {
    marginTop: 4,
    color: colors.text,
  },
  date: {
    marginTop: 6,
    fontSize: 12,
    color: colors.mutedText,
  },
});
