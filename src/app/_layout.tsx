import { Stack, useRouter, useSegments } from "expo-router";
import { User } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { subscribeToAuthState } from "@/services/auth";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();

  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (user === undefined) return;

    const isOnAuthScreen =
      segments[0] === undefined || segments[0] === "register";

    if (!user && !isOnAuthScreen) {
      router.replace("/");
    } else if (user && isOnAuthScreen) {
      router.replace("/dashboard");
    }
  }, [user, segments]);

  if (user === undefined) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ headerShown: false }} />

      <Stack.Screen name="dashboard" options={{ headerShown: false }} />
      <Stack.Screen name="add-student" options={{ title: "Add Student" }} />
      <Stack.Screen name="edit-student" options={{ title: "Edit Student" }} />
    </Stack>
  );
}
