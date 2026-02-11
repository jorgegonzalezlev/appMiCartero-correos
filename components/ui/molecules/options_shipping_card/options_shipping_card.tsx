import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, TouchableOpacity, View } from 'react-native';

export interface OptionsShippingCardProps {
    selected: boolean;
    onPress: () => void;
    title: string;
    subtitle?: string;
    icon: React.ReactNode;
    titleStyle?: StyleProp<TextStyle>;
    subtitleStyle?: StyleProp<TextStyle>;
    disabled?: boolean;
}

const OptionsShippingCard: React.FC<OptionsShippingCardProps> = ({
    selected,
    onPress,
    title,
    subtitle,
    icon,
    titleStyle,
    subtitleStyle,
    disabled = false,
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.85}
            disabled={disabled}
            style={[
                styles.card,
                selected ? styles.cardSelected : undefined,
                disabled ? styles.cardDisabled : undefined,
            ]}
        >
            <View style={styles.iconContainer}>{icon}</View>
            <View style={styles.textContainer}>
                <Text style={[styles.cardTitle, titleStyle]}>{title}</Text>
                {subtitle ? (
                    <Text style={[styles.cardSubtitle, subtitleStyle]}>{subtitle}</Text>
                ) : null}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: ColorManager.secondary100,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
    },
    cardSelected: {
        borderWidth: 1,
        borderColor: ColorManager.primary80,
        shadowColor: ColorManager.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.16,
        shadowRadius: 8,
        elevation: 4,
    },
    cardDisabled: {
        opacity: 0.5,
    },
    iconContainer: {
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        color: ColorManager.primary40,
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
        letterSpacing: 0.1,
    },
    cardSubtitle: {
        color: ColorManager.secondary40,
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        letterSpacing: 0.4,
        marginTop: 4,
    },
});

export default OptionsShippingCard;
