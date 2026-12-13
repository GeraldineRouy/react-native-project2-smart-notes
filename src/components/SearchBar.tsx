import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "@/constants/colors";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Rechercher une note…"
        placeholderTextColor={colors.mutedText}
        style={styles.input}
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Rechercher dans les notes"
      />
      {value !== "" && (
        <Pressable
          onPress={() => onChangeText("")}
          style={styles.clearButton}
          accessibilityRole="button"
          accessibilityLabel="Effacer la recherche"
        >
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    backgroundColor: colors.white,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
  clearButton: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  clearText: {
    fontSize: 18,
    color: colors.mutedText,
  },
});
