import { ColorManager } from '@/constants/ColorManager';
import {Ionicons, MaterialIcons} from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

interface CardListOptionsProps {
    onPress?: () => void;
    cardDisabled?: boolean;
    backgroundColor?: string;
    preAdmit?: boolean;
    finish?: boolean;
    cardEnabled?: boolean;
    cardPass?: boolean;
    cardFinish?: boolean;
    title: string;
    subtitle?: string;
    icon?: keyof typeof MaterialIcons.glyphMap | keyof typeof Ionicons.glyphMap; // MaterialIcons or Ionicons name
    iconSVG?: string; // SVG asset path
    iconWidth?: number;
    iconHeight?: number;
    noBold?: boolean;
    // Switch props
    showSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
    // Arrow props
    hideArrow?: boolean;
    // Circle mount props
    circleMount?: boolean;
    circleMountValue?: number;
}

const CardListOptions: React.FC<CardListOptionsProps> = ({
    onPress,
    cardDisabled,
    backgroundColor,
    preAdmit,
    finish,
    cardEnabled,
    cardPass,
    cardFinish,
    title,
    subtitle,
    icon,
    iconSVG,
    iconWidth,
    iconHeight,
    noBold,
    showSwitch = false,
    switchValue = false,
    onSwitchChange,
    hideArrow = false,
    circleMount = false,
    circleMountValue,
}) => {
    // Color logic
    let cardStyle = {};
    let iconColor: string = ColorManager.drawerPrimary;
    let textColor: string = ColorManager.drawerPrimary;
    let arrowColor: string = ColorManager.drawerPrimary;

    if (finish) {
        cardStyle = { backgroundColor: ColorManager.finalCardBackgroundColor };
        iconColor = ColorManager.finalIconBorderColor;
        textColor = ColorManager.finalTextBorderColor;
        arrowColor = ColorManager.finalTextBorderColor;
    } else if (preAdmit) {
        if (cardFinish) {
            cardStyle = { backgroundColor: ColorManager.finalCardBackgroundColor };
            iconColor = ColorManager.finalIconBorderColor;
            textColor = ColorManager.finalTextBorderColor;
            arrowColor = ColorManager.finalTextBorderColor;
        } else if (cardPass) {
            cardStyle = { backgroundColor: ColorManager.cardStepEnabledColor };
            iconColor = ColorManager.iconCardStepPreAdmissionFinishColor;
            textColor = ColorManager.titleCardStepPreAdmissionFinishColor;
            arrowColor = ColorManager.titleCardStepPreAdmissionFinishColor;
        } else if (cardEnabled) {
            cardStyle = { backgroundColor: ColorManager.cardStepDisabledColor };
            iconColor = ColorManager.iconCardStepPreAdmissionEnabledColor;
            textColor = ColorManager.titleCardStepPreAdmissionEnabledColor;
            arrowColor = ColorManager.titleCardStepPreAdmissionEnabledColor;
        } else {
            cardStyle = { backgroundColor: ColorManager.cardStepEnabledColor };
            iconColor = ColorManager.iconCardStepPreAdmissionDisabledColor;
            textColor = ColorManager.titleCardStepPreAdmissionDisabledColor;
            arrowColor = ColorManager.titleCardStepPreAdmissionDisabledColor;
        }
    } else {
        cardStyle = { backgroundColor: backgroundColor || '#fff' };
        iconColor = ColorManager.drawerPrimary;
        textColor = ColorManager.drawerPrimary;
        arrowColor = ColorManager.drawerPrimary;
    }

    const renderIcon = () => {
        if (icon) {
            // Check if the icon name exists in Ionicons (usually with -outline, -sharp suffixes)
            const isIonicon = icon in Ionicons.glyphMap;

            if (isIonicon) {
                return (
                    <Ionicons
                        // @ts-ignore - Dynamic icon selection between MaterialIcons and Ionicons
                        name={icon}
                        size={iconWidth || 24}
                        color={iconColor}
                        style={{ marginRight: 12 }}
                    />
                );
            } else {
                return (
                    <MaterialIcons
                        // @ts-ignore - Dynamic icon selection between MaterialIcons and Ionicons
                        name={icon}
                        size={iconWidth || 24}
                        color={iconColor}
                        style={{ marginRight: 12 }}
                    />
                );
            }
        } else if (iconSVG) {
            return (
                <View style={{ width: iconWidth || 24, height: 24, marginRight: 12 }}>
                    <SvgXml
                        xml={iconSVG}
                        width={iconWidth ? iconWidth - 4 : 20}
                        height={iconHeight ? iconHeight - 4 : 20}
                        fill={iconColor}
                    />
                </View>
            );
        }
        return null;
    };

    return (
        <TouchableOpacity
            onPress={cardFinish ? undefined : onPress}
            activeOpacity={0.7}
            disabled={cardFinish}
            style={[styles.card, cardStyle]}
        >
            {renderIcon()}
            <View style={styles.content}>
                <Text
                    style={[
                        styles.title,
                        {
                            color: textColor,
                            fontWeight: noBold ? '400' : '600',
                        },
                    ]}
                >
                    {title}
                </Text>
                {subtitle ? (
                    <Text
                        style={[
                            styles.subtitle,
                            {
                                color: textColor,
                            },
                        ]}
                    >
                        {subtitle}
                    </Text>
                ) : null}
            </View>
            {showSwitch ? (
                <Switch
                    value={switchValue}
                    onValueChange={onSwitchChange}
                    trackColor={{ false: '#E5E5E5', true: ColorManager.avatarBackground }}
                    thumbColor={switchValue ? ColorManager.primary : '#FFFFFF'}
                    style={{ 
                        transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }],
                    }}
                />
            ) : circleMount && circleMountValue !== undefined ? (
                <View style={styles.circleMountContainer}>
                    <Text style={styles.circleMountText}>{circleMountValue}</Text>
                </View>
            ) : !hideArrow ? (
                <MaterialIcons
                    name="keyboard-arrow-right"
                    size={24}
                    color={arrowColor}
                />
            ) : null}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 8,
        elevation: Platform.OS === 'android' ? 2 : 0,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },
    content: {
        flex: 1,
        paddingRight: 13,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        textAlign: 'left',
    },
    subtitle: {
        fontSize: 12,
        fontWeight: '400',
        textAlign: 'left',
        marginTop: 2,
    },
    circleMountContainer: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: ColorManager.error40Merken || '#BA1B1B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleMountText: {
        fontSize: 11,
        fontWeight: '400',
        color: ColorManager.onPrimary || '#FFFFFF',
        letterSpacing: 0.1,
        textAlign: 'center',
    },
});

export default CardListOptions;