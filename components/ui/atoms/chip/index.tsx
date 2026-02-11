import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CustomChipProps {
    text: string;
    backgroundColor?: string;
    textColor?: string;
    topNoBorder?: boolean;
    bottomNoBorder?: boolean;
}

const CustomChip: React.FC<CustomChipProps> = ({
    text,
    backgroundColor = ColorManager.custom299Merken,
    textColor = ColorManager.customTextChipMerken,
    topNoBorder = false,
    bottomNoBorder = false,
}) => {
    const baseRadius = 8;

    return (
        <View
            style={[
                styles.chip,
                {
                    backgroundColor,
                    borderTopLeftRadius: topNoBorder ? 0 : baseRadius,
                    borderTopRightRadius: topNoBorder ? 0 : baseRadius,
                    borderBottomLeftRadius: bottomNoBorder ? 0 : baseRadius,
                    borderBottomRightRadius: bottomNoBorder ? 0 : baseRadius,
                },
            ]}
        >
            <Text
                style={[
                    styles.text,
                    {
                        color: textColor,
                    },
                ]}
            >
                {text}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    chip: {
        borderRadius: 8,
        paddingVertical: 4,
        paddingHorizontal: 8,
        alignSelf: 'flex-start',
    },
    text: {
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 18,
        letterSpacing: 0.4,
        textAlign: 'center',
    },
});

export default CustomChip;