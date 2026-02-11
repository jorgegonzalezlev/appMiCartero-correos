import { Stack } from 'expo-router';
import React from 'react';

export default function ConfigurationAccountLayout({ children }: { children: React.ReactNode }) {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        >
            {children}
        </Stack>
    );
}