
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


type CheckListProps = {
    text: string;
    value?: boolean;
    onChange: (selected: boolean) => void;
};


export const CheckList: React.FC<CheckListProps> = ({ text, onChange, value }) => {
    const [selectedInternal, setSelectedInternal] = React.useState(false);

    const isSelected = value !== undefined ? value : selectedInternal;

    const handlePress = () => {
        const newValue = !isSelected;
        if (value === undefined) {
            setSelectedInternal(newValue);
        }
        onChange(newValue);
    };
    return (
        <TouchableOpacity
            style={styles.checkListContainer}
            onPress={handlePress}
            activeOpacity={0.7}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isSelected }}
        >
            <View style={styles.checkboxIcon}>
                {isSelected ? (
                    <View style={[styles.checkbox, styles.checkboxSelected]}>
                        <Text style={styles.checkmark}>✓</Text>
                    </View>
                ) : (
                    <View style={styles.checkbox} />
                )}
            </View>
            <View style={styles.spacer} />
            <Text style={styles.checkListText}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    checkListContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: 'transparent',
        marginBottom: 8,
    },
    checkboxIcon: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#676767',
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: '#37994C',
        borderColor: '#37994C',
    },
    checkmark: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    spacer: {
        width: 12,
    },
    checkListText: {
        fontSize: 16,
        color: '#474747',
        fontWeight: '500',
    },
});