import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

type Tab = {
  label: string;
  value: string;
};

interface TabSelectProps {
  tabs: Tab[];
  onChange?: (value: string) => void;
  initialValue?: string;
}

const TabSelect: React.FC<TabSelectProps> = ({ tabs, onChange, initialValue }) => {
  const [selected, setSelected] = useState(initialValue || tabs[0]?.value);

  const handleSelect = (value: string) => {
    setSelected(value);
    if (onChange) onChange(value);
  };

  return (
    <View style={styles.tabContainer}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.value}
          onPress={() => handleSelect(tab.value)}
          style={[
            styles.tab,
            selected === tab.value && styles.tabSelected,
          ]}
        >
          <Text style={selected === tab.value ? styles.tabTextSelected : styles.tabText}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  tabSelected: {
    backgroundColor: "#fff",
    borderBottomWidth: 2,
    borderBottomColor: "#0070f3",
  },
  tabText: {
    color: "#333",
    fontWeight: "normal",
  },
  tabTextSelected: {
    color: "#0070f3",
    fontWeight: "bold",
  },
});

export default TabSelect;