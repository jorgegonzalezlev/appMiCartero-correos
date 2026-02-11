import { Stack } from "expo-router";
import React from "react";

export default function AddressLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="addAddress" />
      <Stack.Screen name="editAddress" />
    </Stack>
  );
}
