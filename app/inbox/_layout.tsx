import { Stack } from "expo-router";
import React from "react";

export default function InboxLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="addInbox" />
            <Stack.Screen name="editInbox" />
            <Stack.Screen name="requestInbox" />
        </Stack>
    );
}