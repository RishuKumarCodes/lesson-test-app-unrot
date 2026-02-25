import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" backgroundColor="#0a0c10" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0a0c10" },
          headerTintColor: "#f1f5f9",
          headerTitleStyle: { fontWeight: "bold", color: "#f1f5f9" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#0a0c10" },
          headerBackButtonMenuEnabled: false,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="lesson/[id]" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
