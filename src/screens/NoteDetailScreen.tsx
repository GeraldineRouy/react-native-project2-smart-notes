import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useNotes } from "@/context/NotesContext";
import { useNoteAi } from "@/hooks/useNoteAi";
import type { AiSuggestion } from "@/types/ai";
import type { Note } from "@/types/note";
import PrimaryButton from "@/components/PrimaryButton";
import TagList from "@/components/TagList";
import AiActions from "@/components/AiActions";
import AiSuggestionCard from "@/components/AiSuggestionCard";
import ErrorBanner from "@/components/ErrorBanner";
import { formatDate } from "@/utils/formatDate";
import { confirm } from "@/utils/confirm";
import { colors } from "@/constants/colors";

/**
 * Tells whether accepting the suggestion would change nothing (e.g. no spelling mistake found).
 */
function isSuggestionUnchanged(suggestion: AiSuggestion, note: Note): boolean {
  if (suggestion.action === "fixSpelling") {
    return suggestion.text.trim() === note.content.trim();
  }
  if (suggestion.action === "suggestTags") {
    return [...suggestion.tags].sort().join(",") === [...note.tags].sort().join(",");
  }
  return false;
}

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getNote, updateNote, deleteNote } = useNotes();
  const { runningAction, errorMessage, suggestion, run, retry, dismiss } = useNoteAi();
  const note = getNote(id);

  if (!note) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: "Note introuvable" }} />
        <Text style={styles.notFound}>Cette note n'existe pas ou a été supprimée.</Text>
      </View>
    );
  }

  const hasText = note.title.trim() !== "" || note.content.trim() !== "";

  const handleDelete = () => {
    confirm("Supprimer la note", `Supprimer « ${note.title || "Sans titre"} » ? Cette action est définitive.`, "Supprimer", () => {
      deleteNote(note.id);
      router.back();
    });
  };

  const handleAccept = () => {
    if (!suggestion) {
      return;
    }
    switch (suggestion.action) {
      case "summarize":
        updateNote(note.id, { content: `Résumé : ${suggestion.text}\n\n${note.content}` });
        break;
      case "fixSpelling":
        updateNote(note.id, { content: suggestion.text });
        break;
      case "suggestTags":
        updateNote(note.id, { tags: suggestion.tags });
        break;
    }
    dismiss();
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Stack.Screen options={{ title: note.title || "Sans titre" }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.date}>Modifiée le {formatDate(note.updatedAt)}</Text>
        <TagList tags={note.tags} />
        <Text style={styles.body}>{note.content || "(note vide)"}</Text>

        <View style={styles.aiSection}>
          <Text style={styles.sectionTitle}>Assistant IA</Text>
          <AiActions runningAction={runningAction} isDisabled={!hasText} onRun={(action) => run(action, note)} />
          {!hasText && <Text style={styles.hint}>Ajoutez du texte à la note pour utiliser l'IA.</Text>}
          {note.content.trim() === "" && hasText && (
            <Text style={styles.hint}>« Corriger » ne s'applique qu'au contenu, qui est vide.</Text>
          )}
          {errorMessage && <ErrorBanner message={errorMessage} onRetry={retry} />}
          {suggestion && (
            <AiSuggestionCard
              suggestion={suggestion}
              isUnchanged={isSuggestionUnchanged(suggestion, note)}
              onAccept={handleAccept}
              onRefuse={dismiss}
            />
          )}
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <View style={styles.action}>
          <PrimaryButton
            title="Modifier"
            onPress={() => router.push({ pathname: "/notes/edit", params: { id: note.id } })}
          />
        </View>
        <View style={styles.action}>
          <PrimaryButton title="Supprimer" variant="danger" onPress={handleDelete} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  date: {
    fontSize: 12,
    color: colors.mutedText,
  },
  body: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  aiSection: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: colors.text,
    marginBottom: 8,
  },
  hint: {
    marginTop: 8,
    fontSize: 12,
    color: colors.mutedText,
  },
  notFound: {
    textAlign: "center",
    marginTop: 40,
    color: colors.mutedText,
  },
  actions: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
  },
  action: {
    flex: 1,
  },
});
