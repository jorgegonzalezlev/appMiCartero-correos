import React from 'react';
import { Slot, Stack } from 'expo-router';

// Este layout debe renderizar a sus rutas hijas (index y code_validate).
// Usamos Stack sin header y Slot para habilitar la navegación a code_validate.
const ChangePasswordLayout = () => {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="code_validate" options={{ headerShown: false }} />
        </Stack>
    );
}

export default ChangePasswordLayout