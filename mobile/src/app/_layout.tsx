import "../global.css";

import { Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";

import { darkTheme, lightTheme } from "@/shared/theme/navigation";
export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <>
      <ThemeProvider value={colorScheme === "dark" ? darkTheme : lightTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="projects/[slug]"
            options={{
              title: "Project",
              headerBackButtonDisplayMode: "minimal",
            }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </>
  );
}
