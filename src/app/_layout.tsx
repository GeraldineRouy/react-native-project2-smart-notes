import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NotesProvider } from "@/context/NotesContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <NotesProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: "Mes notes" }} />
        </Stack>
      </NotesProvider>
    </SafeAreaProvider>
  );
}
