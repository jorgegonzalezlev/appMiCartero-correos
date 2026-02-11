import SnackbarMerken from "@/components/ui/organism/snackbar";
import { ThemeProvider } from "@/components/ui/providers/ThemeProvider";
import { TabNavigationProvider } from "@/contexts/TabNavigationContext";
import {
    Roboto_100Thin,
    Roboto_100Thin_Italic,
    Roboto_200ExtraLight,
    Roboto_200ExtraLight_Italic,
    Roboto_300Light,
    Roboto_300Light_Italic,
    Roboto_400Regular, Roboto_400Regular_Italic,
    Roboto_500Medium, Roboto_500Medium_Italic,
    Roboto_600SemiBold, Roboto_600SemiBold_Italic,
    Roboto_700Bold, Roboto_700Bold_Italic,
    Roboto_800ExtraBold, Roboto_800ExtraBold_Italic,
    Roboto_900Black,
    Roboto_900Black_Italic,
    useFonts
} from "@expo-google-fonts/roboto";
import { Stack } from 'expo-router';
import { createContext, useCallback, useState } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';

export const SnackbarContext = createContext({
    showSnackbar: (_message: string, _duration?: number) => { },
    hideSnackbar: () => { },
});

export default function App() {
    let [fontsLoaded] = useFonts({
        Roboto_100Thin,
        Roboto_200ExtraLight,
        Roboto_300Light,
        Roboto_400Regular,
        Roboto_500Medium,
        Roboto_600SemiBold,
        Roboto_700Bold,
        Roboto_800ExtraBold,
        Roboto_900Black,
        Roboto_100Thin_Italic,
        Roboto_200ExtraLight_Italic,
        Roboto_300Light_Italic,
        Roboto_400Regular_Italic,
        Roboto_500Medium_Italic,
        Roboto_600SemiBold_Italic,
        Roboto_700Bold_Italic,
        Roboto_800ExtraBold_Italic,
        Roboto_900Black_Italic
    });

    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarDuration, setSnackbarDuration] = useState(3000);

    const showSnackbar = useCallback((message: string, duration = 3000) => {
        setSnackbarMessage(message);
        setSnackbarDuration(duration);
        setSnackbarVisible(true);
    }, []);

    const hideSnackbar = useCallback(() => {
        setSnackbarVisible(false);
    }, []);

    if (!fontsLoaded) {
        return null;
    } else {
    return (
        <SafeAreaProvider>
        <TabNavigationProvider>
        <SnackbarContext.Provider value={{ showSnackbar, hideSnackbar }}>
        <ThemeProvider>
            <StatusBar
                backgroundColor="#D61500"
                barStyle="light-content"
                animated
            />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: "#FBFBFB" , flex: 1},
                }}
            />
            <SnackbarMerken
                visible={snackbarVisible}
                message={snackbarMessage}
                duration={snackbarDuration}
                onHide={hideSnackbar}
            />
        </ThemeProvider>
        </SnackbarContext.Provider>
        </TabNavigationProvider>
        </SafeAreaProvider>
    );
    }
};
