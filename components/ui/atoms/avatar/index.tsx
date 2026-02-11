
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import {ColorManager} from "@/constants/ColorManager";

/**
 * Avatar Component
 * @param image - URL de la imagen del avatar (opcional)
 * @param onTap - Callback que se ejecuta al hacer click en el avatar
 * @param radius - Radio del avatar (por defecto 40)
 * @param editEnabled - Muestra el icono de editar cámara (por defecto false)
 */

type AvatarProps = {
    image?: string;
    onTap?: () => void;
    radius?: number;
    editEnabled?: boolean;
};

const Avatar: React.FC<AvatarProps> = ({
    image,
    onTap,
    radius = 40,
    editEnabled = false,
}) => {
    const avatarSize = radius * 2;

    const renderAvatar = () => {
        if (image) {
            // Si hay imagen, mostrar imagen de red
            return (
                <View style={[styles.avatarContainer, { width: avatarSize, height: avatarSize, borderRadius: radius }]}>
                    <Image
                        source={{ uri: image }}
                        style={[styles.avatarImage, { width: avatarSize, height: avatarSize, borderRadius: radius }]}
                        resizeMode="cover"
                    />
                </View>
            );
        } else {
            // Si no hay imagen, mostrar icono por defecto
            return (
                <View style={[
                    styles.avatarContainer,
                    styles.avatarPlaceholder,
                    { width: avatarSize, height: avatarSize, borderRadius: radius }
                ]}>
                    <Ionicons
                        name="person"
                        size={avatarSize * 0.6}
                        color="#FFFFFF"
                    />
                </View>
            );
        }
    };

    const renderEditIcon = () => {
        if (!editEnabled) return null;

        return (
            <View style={[styles.cameraIconContainer, { right: 0, bottom: 0 }]}>
                <View style={styles.cameraIconBackground}>
                    <Ionicons name="camera" size={16} color="#FFFFFF" />
                </View>
            </View>
        );
    };

    const content = (
        <View style={styles.container}>
            {renderAvatar()}
            {renderEditIcon()}
        </View>
    );

    if (onTap) {
        return (
            <TouchableOpacity onPress={onTap} activeOpacity={0.7}>
                {content}
            </TouchableOpacity>
        );
    }

    return content;
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    avatarContainer: {
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    avatarPlaceholder: {
        backgroundColor: ColorManager.avatarBackground || '#007AFF',
    },
    avatarImage: {
        backgroundColor: 'transparent',
    },
    cameraIconContainer: {
        position: 'absolute',
    },
    cameraIconBackground: {
        backgroundColor: ColorManager.primary || '#007AFF',
        borderRadius: 16,
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
});

export default Avatar;
