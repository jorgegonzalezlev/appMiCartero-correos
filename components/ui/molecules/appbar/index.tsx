// components/AppBar.tsx

import React, { ReactNode } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Platform,
    StatusBar,
    Pressable,
    ViewStyle,
    TextStyle,
    GestureResponderEvent,
} from 'react-native';
import {MaterialIcons} from "@expo/vector-icons";
import {useSafeAreaInsets} from "react-native-safe-area-context";

interface AppBarProps {
    title: string;
    onBack?: (event: GestureResponderEvent) => void;
    rightIcon?: keyof typeof MaterialIcons.glyphMap;
    onRightPress?: (event: GestureResponderEvent) => void;
    style?: ViewStyle;
    titleStyle?: TextStyle;
    backgroundColor?: string;
    iconColor?: string;
}

const AppBar: React.FC<AppBarProps> = ({
                                           title,
                                           onBack,
                                           rightIcon,
                                           onRightPress,
                                           style,
                                           titleStyle,
                                           backgroundColor = '#fff',
                                           iconColor = '#201A19',
                                       }) => {
    const containerHeight = Platform.OS === 'ios'
        ? 44 + (StatusBar.currentHeight ?? 20)
        : 56 + (StatusBar.currentHeight ?? 0);
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.container, { backgroundColor, height: containerHeight+insets.top, paddingTop: StatusBar.currentHeight ?? 0 }, style]}>
            {onBack ? (
                <Pressable style={[styles.iconButton, { marginTop: insets.top }]} onPress={onBack}>
                    <MaterialIcons name="arrow-back" size={24} color="#676767"/>
                </Pressable>
            ) : (
                <View style={styles.iconPlaceholder} />
            )}

            <Text style={[styles.title, { color: iconColor, marginTop: insets.top }, titleStyle]}>
                {title}
            </Text>

            {rightIcon ? (
                <Pressable style={[styles.iconButton, { marginTop: insets.top }]} onPress={onRightPress}>
                    <MaterialIcons name={rightIcon} size={24} color="#676767" />
                </Pressable>
            ) : (
                <View style={styles.iconPlaceholder} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        borderBottomColor: '#E5E5E5',
        borderBottomWidth: 1
    },
    iconButton: {
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconPlaceholder: {
        width: 40,
    },
    title: {
        flex: 1,
        textAlign: 'center',
        fontSize: 22,
        fontFamily: "Roboto_500Medium"

    },
});

export default AppBar;
