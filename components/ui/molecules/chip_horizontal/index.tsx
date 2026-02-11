

import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const styles = StyleSheet.create({
    chipRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 8,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E7EAF8',
        backgroundColor: '#E7EAF8',
        paddingVertical: 8,
        paddingHorizontal: 16,
        minHeight: 36,
        marginRight: 4,
    },
    chipSelected: {
        backgroundColor: 'rgba(0, 51, 160, 0.12)',
        borderColor: '#0033A0',
    },
    chipText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#0033A0',
    },
    chipTextSelected: {
        color: '#0033A0',
    },
    checkIcon: {
        marginRight: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkText: {
        fontSize: 14,
        color: '#0033A0',
        fontWeight: 'bold',
    },
});


type ChipHorizontalProps = {
    options: string[];
    onSelect?: (selectedIndex: number) => void;
    initialSelected?: number;
};

export const ChipHorizontal: React.FC<ChipHorizontalProps> = ({
    options,
    onSelect,
    initialSelected = -1,
}) => {
    const [selected, setSelected] = useState(initialSelected);

    const handleSelect = (idx: number) => {
        setSelected(idx);
        if (onSelect) onSelect(idx);
    };

    return (
        <View style={styles.chipRow}>
            {options.map((text, idx) => {
                const isSelected = selected === idx;
                return (
                    <TouchableOpacity
                        key={text}
                        onPress={() => handleSelect(idx)}
                        style={[styles.chip, isSelected && styles.chipSelected]}
                        activeOpacity={0.7}
                    >
                        {isSelected && (
                            <View style={styles.checkIcon}>
                                {/* Simple checkmark using Text, puedes reemplazar por un SVG nativo si lo prefieres */}
                                <Text style={styles.checkText}>✓</Text>
                            </View>
                        )}
                        <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{text}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};