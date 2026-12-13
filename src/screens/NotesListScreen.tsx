import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useNotes } from "@/context/NotesContext";
import NoteCard from "@/components/NoteCard";
import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/constants/colors";

export default function NotesListScreen() {
  const { notes, isLoaded } = useNotes();

  if (!isLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // Most recently edited notes first.
  const sortedNotes = [...notes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <FlatList
        data={sortedNotes}
        keyExtractor={(note) => note.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => router.push({ pathname: "/notes/[id]", params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aucune note pour l'instant. Créez la première !</Text>}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.footer}>
        <PrimaryButton title="+ Nouvelle note" onPress={() => router.push("/notes/edit")} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  listContent: {
    paddingVertical: 8,
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    marginHorizontal: 24,
    color: colors.mutedText,
  },
  footer: {
    padding: 16,
  },
});
