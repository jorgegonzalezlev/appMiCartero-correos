import { Stack, useRouter } from 'expo-router';
import React, { createContext, useContext } from 'react';

interface ProfileActionsContextType {
    handleEditProfile: () => void;
    handleNotifications: () => void;
    handleMyCartero: () => void;
    handleMessages: () => void;
    handleAvatarClick: () => void;
}

const ProfileActionsContext = createContext<ProfileActionsContextType | undefined>(undefined);

export const useProfileActions = () => {
    const context = useContext(ProfileActionsContext);
    if (context === undefined) {
        throw new Error('useProfileActions must be used within ProfileActionsProvider');
    }
    return context;
};

export default function MyProfileDetailsLayout() {
    const router = useRouter();

    const handleEditProfile = () => {
        // Navega al stack hijo de edición de perfil
        router.push('/my_profile/edit_profile');
        console.log('Editar perfil');
        // Navigate to edit profile screen
    };

    const handleNotifications = () => {
        console.log('Notificaciones tocado');
        // Navigate to notifications screen
    };

    const handleMyCartero = () => {
        console.log('Mi Cartero tocado');
        // Navigate to my cartero screen
    };

    const handleMessages = () => {
        console.log('Mensajes tocado');
        // Navigate to messages screen
    };

    const handleAvatarClick = () => {
        console.log('Avatar clicked');
        // Handle avatar click
    };

    return (
        <ProfileActionsContext.Provider value={{
            handleEditProfile,
            handleNotifications,
            handleMyCartero,
            handleMessages,
            handleAvatarClick
        }}>
            <Stack screenOptions={{ headerShown: false }} />
        </ProfileActionsContext.Provider>
    );
}