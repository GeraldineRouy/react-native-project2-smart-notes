import { useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useNotes } from "@/context/NotesContext";
import NoteCard from "@/components/NoteCard";
import PrimaryButton from "@/components/PrimaryButton";
import SearchBar from "@/components/SearchBar";
import { filterNotes } from "@/utils/filterNotes";
import { colors } from "@/constants/colors";

export default function NotesListScreen() {
  const { notes, isLoaded } = useNotes();
  const [searchText, setSearchText] = useState("");

  if (!isLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // Search first, then show the most recently edited notes first.
  const visibleNotes = filterNotes(notes, searchText).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const emptyMessage =
    notes.length === 0
      ? "Aucune note pour l'instant. Créez la première !"
      : `Aucune note ne correspond à « ${searchText.trim()} ».`;

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <SearchBar value={searchText} onChangeText={setSearchText} />
      <FlatList
        data={visibleNotes}
        keyExtractor={(note) => note.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => router.push({ pathname: "/notes/[id]", params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
        keyboardShouldPersistTaps="handled"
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
