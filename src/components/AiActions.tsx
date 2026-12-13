import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import type { AiAction } from "@/types/ai";
import { colors } from "@/constants/colors";

const ACTION_LABELS: Record<AiAction, string> = {
  summarize: "Résumer",
  fixSpelling: "Corriger",
  suggestTags: "Tags",
};

type AiActionsProps = {
  runningAction: AiAction | null;
  isDisabled: boolean;
  onRun: (action: AiAction) => void;
};

/**
 * The three AI buttons. The button of the running action shows a spinner.
 */
export default function AiActions({ runningAction, isDisabled, onRun }: AiActionsProps) {
  const actions = Object.keys(ACTION_LABELS) as AiAction[];

  return (
    <View style={styles.container}>
      {actions.map((action) => {
        const isRunning = runningAction === action;
        const disabled = isDisabled || runningAction !== null;
        return (
          <Pressable
            key={action}
            onPress={() => onRun(action)}
            disabled={disabled}
            style={({ pressed }) => [styles.button, (pressed || disabled) && styles.faded]}
            accessibilityRole="button"
            accessibilityLabel={`${ACTION_LABELS[action]} avec l'IA`}
            accessibilityState={{ disabled, busy: isRunning }}
          >
            {isRunning ? (
              <ActivityIndicator color={colors.accent} />
            ) : (
              <Text style={styles.text}>✨ {ACTION_LABELS[action]}</Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    flex: 1,
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.accent,
    backgroundColor: colors.white,
  },
  faded: {
    opacity: 0.5,
  },
  text: {
    color: colors.accent,
    fontWeight: "bold",
  },
});
