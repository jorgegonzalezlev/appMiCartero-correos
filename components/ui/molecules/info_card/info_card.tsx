import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    StyleProp,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

interface InfoCardProps {
    leftIcon?: keyof typeof MaterialIcons.glyphMap;
    leftIconCustom?: React.ReactNode;
    topText: string;
    bottomText?: string | null;
    onEditPress?: () => void;
    disableEdit?: boolean;
    // Customization options
    noBorder?: boolean;
    borderEnabled?: boolean;
    backgroundColor?: string;
    topTextColor?: string;
    bottomTextColor?: string;
    topTextStyle?: object;
    bottomTextStyle?: object;
    selected?: boolean;
    // Ocultar la línea/divisor del bottomText
    hideBottomDivider?: boolean;
    // Estilo opcional para el contenedor principal (márgenes, etc.)
    containerStyle?: StyleProp<ViewStyle>;
}

const InfoCard: React.FC<InfoCardProps> = ({
    leftIcon,
    leftIconCustom,
    topText,
    bottomText,
    onEditPress,
    disableEdit = false,
    noBorder = false,
    borderEnabled = true,
    backgroundColor = ColorManager.secondary100,
    topTextColor = ColorManager.secondary40,
    bottomTextColor = ColorManager.secondary40,
    topTextStyle = {},
    bottomTextStyle = {},
    selected = false,
    hideBottomDivider = false,
    containerStyle,
}) => {
    const displayBottomText = bottomText || 'Sin información';
    const isDefaultText = displayBottomText === 'Sin información';
    const hasLineBreaks = !!displayBottomText && displayBottomText.includes('\n');

    const borderOff = noBorder || !borderEnabled;

    return (
        <View
            style={[
                styles.containerInfo,
                containerStyle,
                {
                    backgroundColor,
                    borderWidth: borderOff ? 0 : 1,
                    borderColor: borderOff
                        ? 'transparent'
                        : selected
                            ? ColorManager.primary80
                            : ColorManager.secondary80,
                },
            ]}
        >
            <View style={styles.iconContainer}>
                {leftIconCustom ? (
                    leftIconCustom
                ) : (
                    <MaterialIcons 
                        name={leftIcon!} 
                        size={30} 
                        color={ColorManager.secondary40} 
                    />
                )}
            </View>
            <View style={styles.textsContainer}>
                <Text style={[
                    styles.cardText, 
                    { color: topTextColor },
                    topTextStyle
                ]}>{topText}</Text>
                <View style={styles.bottomTextContainer}>
                    {isDefaultText ? (
                        <>
                            {!hideBottomDivider && (
                                <Text style={styles.divider}>|</Text>
                            )}
                            <Text
                                style={[
                                    styles.cardText,
                                    { color: bottomTextColor },
                                    bottomTextStyle,
                                ]}
                            >
                                {displayBottomText}
                            </Text>
                        </>
                    ) : hasLineBreaks ? (
                        <>
                            {!hideBottomDivider && (
                                <View style={styles.verticalDivider} />
                            )}
                            <View style={styles.multiLineContainer}>
                                {displayBottomText.split('\n').map((line, index) => (
                                    <Text
                                        key={index}
                                        style={[
                                            styles.cardText,
                                            styles.infoText,
                                            bottomTextStyle,
                                        ]}
                                    >
                                        {line.trim()}
                                    </Text>
                                ))}
                            </View>
                        </>
                    ) : (
                        <>
                            {!hideBottomDivider && (
                                <View style={styles.verticalDivider} />
                            )}
                            <Text
                                style={[
                                    styles.cardText,
                                    styles.infoText,
                                    bottomTextStyle,
                                ]}
                            >
                                {displayBottomText}
                            </Text>
                        </>
                    )}
                </View>
            </View>
            {!disableEdit && (
                <TouchableOpacity 
                    style={styles.editIconContainer}
                    onPress={onEditPress}
                    activeOpacity={0.7}
                >
                    <MaterialIcons 
                        name="edit" 
                        size={24} 
                        color={ColorManager.secondary40} 
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    containerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
    },
    iconContainer: {
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textsContainer: {
        flex: 1,
        marginLeft: 12,
    },
    cardText: {
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 14,
        letterSpacing: 0.4,
        color: ColorManager.secondary40,
    },
    bottomTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    divider: {
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 14,
        letterSpacing: 0.4,
        color: ColorManager.secondary40,
        marginRight: 4,
    },
    editIconContainer: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    multiLineContainer: {
        flex: 1,
    },
    verticalDivider: {
        width: 2,
        backgroundColor: ColorManager.primary60,
        marginRight: 8,
        borderRadius: 1,
        alignSelf: 'stretch',
    },
    infoText: {
        color: ColorManager.tertiary40Merken,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        letterSpacing: 0.4,
    },
});

export default InfoCard;