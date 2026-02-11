import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type TabSelectorProps = {
    tabs: string[];
    selectedIndex: number;
    onTabPress: (index: number) => void;
    style?: object;
};

const TabSelector: React.FC<TabSelectorProps> = ({ tabs, selectedIndex, onTabPress, style }) => {
    return (
        <View style={[styles.wrapper, style]}>
            <View style={styles.tabRow}>
                {tabs.map((tab, idx) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tab,
                            selectedIndex === idx ? styles.tabActive : styles.tabInactive
                        ]}
                        onPress={() => onTabPress(idx)}
                        activeOpacity={0.7}
                    >
                        <Text style={[styles.tabText, selectedIndex === idx && styles.tabTextActive]}>{tab}</Text>
                        {selectedIndex === idx && <View style={styles.underline} />}
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        backgroundColor: 'transparent',
        marginTop: 16,
    },
    tabRow: {
        flexDirection: 'row',
        backgroundColor: 'transparent',
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
        position: 'relative',
        borderBottomWidth: 0,
    },
    tabActive: {
        borderBottomWidth: 0,
    },
    tabInactive: {
        borderBottomWidth: 0,
    },
    tabText: {
        fontSize: 14,
        color: '#676767',
        fontWeight: '500',
    },
    tabTextActive: {
        color: '#676767',
        fontWeight: '700',
    },
    underline: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 3,
        backgroundColor: '#676767',
        borderRadius: 1,
    },
});

export default TabSelector;