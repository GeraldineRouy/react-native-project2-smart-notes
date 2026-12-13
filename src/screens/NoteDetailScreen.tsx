import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useNotes } from "@/context/NotesContext";
import PrimaryButton from "@/components/PrimaryButton";
import { formatDate } from "@/utils/formatDate";
import { confirm } from "@/utils/confirm";
import { colors } from "@/constants/colors";

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getNote, deleteNote } = useNotes();
  const note = getNote(id);

  if (!note) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: "Note introuvable" }} />
        <Text style={styles.notFound}>Cette note n'existe pas ou a été supprimée.</Text>
      </View>
    );
  }

  const handleDelete = () => {
    confirm("Supprimer la note", `Supprimer « ${note.title || "Sans titre"} » ? Cette action est définitive.`, "Supprimer", () => {
      deleteNote(note.id);
      router.back();
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Stack.Screen options={{ title: note.title || "Sans titre" }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.date}>Modifiée le {formatDate(note.updatedAt)}</Text>
        <Text style={styles.body}>{note.content || "(note vide)"}</Text>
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
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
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
