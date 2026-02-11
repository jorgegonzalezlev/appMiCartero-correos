import { ColorManager } from "@/constants/ColorManager";
import { MaterialIcons } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";

interface HomeButtonProps {
    icon: React.ReactNode,
    title: string,
    subtitle: string,
    onPress?: () => void,
    style?: ViewStyle
}

const HomeButton = ({icon, title, subtitle, onPress, style}: HomeButtonProps) => {
    return (
        <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
            <View style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
                <View style={{height: 48, width: 48, marginVertical: 16, marginEnd: 16}}>
                    {icon}
                </View>
                <View style={{flex: 1, marginRight: 8}}>
                    <Text style={styles.cardTitle}>{title}</Text>
                    <Text style={styles.cardSubtitle} numberOfLines={2}>{subtitle}</Text>
                </View>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#D61500"/>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: ColorManager.onPrimary,
        borderColor: '#F1F1F1',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
    },
    cardTitle: {
        textAlign: 'left',
        color: '#D61500',
        fontSize: 20,
        fontWeight: '500',
        fontFamily: 'Roboto_500Medium',
        lineHeight: 21,
        letterSpacing: 0.1
    },
    cardSubtitle: {
        textAlign: 'left',
        fontSize: 12,
        fontWeight: '400',
        fontFamily: 'Roboto_400Regular',
        lineHeight: 18,
        color: '#676767',
        letterSpacing: 0.4
    },
});

export default HomeButton