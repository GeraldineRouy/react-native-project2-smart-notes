import { useState } from "react";
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useNotes } from "@/context/NotesContext";
import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/constants/colors";

export default function NoteEditScreen() {
  // No id = creating a new note; an id = editing an existing one.
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { getNote, addNote, updateNote } = useNotes();
  const headerHeight = useHeaderHeight();

  const existingNote = id ? getNote(id) : undefined;
  const isEditing = existingNote !== undefined;

  const [title, setTitle] = useState(existingNote?.title ?? "");
  const [content, setContent] = useState(existingNote?.content ?? "");

  const isEmpty = title.trim() === "" && content.trim() === "";

  const handleSave = () => {
    const input = { title: title.trim(), content: content.trim() };
    if (isEditing) {
      updateNote(existingNote.id, input);
    } else {
      addNote(input);
    }
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Stack.Screen options={{ title: isEditing ? "Modifier la note" : "Nouvelle note" }} />
      <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={headerHeight} style={styles.form}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Titre"
          placeholderTextColor={colors.mutedText}
          style={styles.titleInput}
          accessibilityLabel="Titre de la note"
        />
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Écrivez votre note ici…"
          placeholderTextColor={colors.mutedText}
          style={styles.contentInput}
          multiline
          textAlignVertical="top"
          accessibilityLabel="Contenu de la note"
        />
        {isEmpty && <Text style={styles.hint}>Ajoutez un titre ou un contenu pour enregistrer la note.</Text>}
        <View style={styles.footer}>
          <PrimaryButton title="Enregistrer" onPress={handleSave} disabled={isEmpty} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  form: {
    flex: 1,
    padding: 16,
  },
  titleInput: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    backgroundColor: colors.white,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  contentInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.white,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  hint: {
    marginTop: 8,
    color: colors.mutedText,
  },
  footer: {
    marginTop: 12,
  },
});
