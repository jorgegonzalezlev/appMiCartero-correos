// ThemeProvider.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { themes, Theme, defaultTheme } from '@/constants/theme';

// Definimos el tipo del contexto
type ThemeContextType = {
    theme: Theme;
    toggleTheme: () => void;
};

// Creamos el contexto del tema
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
    children: ReactNode;
};

// Proveedor del tema
export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const [theme, setTheme] = useState<Theme>(defaultTheme);

    const toggleTheme = () => {
        setTheme((prevTheme) =>
            prevTheme === themes.light ? themes.dark : themes.light
        );
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// Hook para usar el contexto en componentes
export const useTheme = (): ThemeContextType => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme debe ser usado dentro de un ThemeProvider');
    }
    return context;
};