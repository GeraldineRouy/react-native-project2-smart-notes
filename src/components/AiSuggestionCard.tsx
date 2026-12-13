import { StyleSheet, Text, View } from "react-native";
import type { AiSuggestion } from "@/types/ai";
import PrimaryButton from "@/components/PrimaryButton";
import TagList from "@/components/TagList";
import { MAX_NOTE_LENGTH } from "@/services/noteAi";
import { colors } from "@/constants/colors";

const TITLES: Record<AiSuggestion["action"], string> = {
  summarize: "Résumé proposé",
  fixSpelling: "Correction proposée",
  suggestTags: "Tags proposés",
};

const ACCEPT_HINTS: Record<AiSuggestion["action"], string> = {
  summarize: "Accepter ajoute le résumé au début de la note.",
  fixSpelling: "Accepter remplace le contenu de la note par cette version.",
  suggestTags: "Accepter remplace les tags de la note.",
};

type AiSuggestionCardProps = {
  suggestion: AiSuggestion;
  isUnchanged: boolean;
  onAccept: () => void;
  onRefuse: () => void;
};

/**
 * Shows what the AI proposes. Nothing changes in the note until the user accepts.
 */
export default function AiSuggestionCard({ suggestion, isUnchanged, onAccept, onRefuse }: AiSuggestionCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{TITLES[suggestion.action]}</Text>

      {suggestion.action === "suggestTags" ? (
        <TagList tags={suggestion.tags} />
      ) : (
        <Text style={styles.text}>{suggestion.text}</Text>
      )}

      {suggestion.wasTruncated && (
        <Text style={styles.warning}>
          Note très longue : seuls les {MAX_NOTE_LENGTH} premiers caractères ont été analysés.
        </Text>
      )}

      {isUnchanged ? (
        <>
          <Text style={styles.hint}>Aucune modification à appliquer : la note est déjà à jour.</Text>
          <PrimaryButton title="Fermer" onPress={onRefuse} />
        </>
      ) : (
        <>
          <Text style={styles.hint}>{ACCEPT_HINTS[suggestion.action]}</Text>
          <View style={styles.buttons}>
            <View style={styles.button}>
              <PrimaryButton title="Refuser" variant="danger" onPress={onRefuse} />
            </View>
            <View style={styles.button}>
              <PrimaryButton title="Accepter" onPress={onAccept} />
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    padding: 12,
    borderRadius: 15,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.accent,
    backgroundColor: colors.white,
  },
  title: {
    fontWeight: "bold",
    color: colors.accent,
    marginBottom: 6,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  warning: {
    marginTop: 8,
    fontSize: 12,
    color: colors.danger,
  },
  hint: {
    marginTop: 10,
    marginBottom: 8,
    fontSize: 12,
    color: colors.mutedText,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
  },
});
