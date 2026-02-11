import { Stack, useRouter } from 'expo-router';
import React, { createContext } from 'react';

export const ConfigurationRouterContext = createContext({
    goToAccount: () => {},
    goToSecurity: () => {},
});

export default function ConfigurationLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    const goToAccount = () => router.push("/configuration/account");
    const goToSecurity = () => router.push('/configuration/security');

    return (
        <ConfigurationRouterContext.Provider value={{ goToAccount, goToSecurity }}>
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                }}
            >
                {children}
            </Stack>
        </ConfigurationRouterContext.Provider>
    );
}