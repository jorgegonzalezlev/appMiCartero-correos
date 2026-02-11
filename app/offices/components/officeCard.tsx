import React from "react";
import {Text, TouchableOpacity, View} from "react-native";
import {MaterialIcons} from "@expo/vector-icons";
import {ColorManager} from "@/constants/ColorManager";

interface OfficeCardProps {
    name: string;
    address: string;
    onPress: () => void;
}

export default function OfficeCard({name, address, onPress}: OfficeCardProps) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={{flexDirection: "row", width: "100%", justifyContent: "space-between", padding: 16, borderWidth: 1, borderColor: "#F1F1F1", borderRadius: 8}}>
                <View style={{width: "90%"}}>
                    <Text style={{color: ColorManager.primary, fontFamily: "Roboto_400Regular", fontSize: 16, fontWeight: "500", lineHeight: 21, letterSpacing: 0.1, marginBottom: 4 }}>
                        {name}
                    </Text>
                    <Text style={{color: ColorManager.secundary40Merken, fontFamily: "Roboto_400Regular", fontSize: 14, fontWeight: "500", lineHeight: 21, letterSpacing: 0.1 }}>
                        {address}
                    </Text>
                </View>
                <View style={{ width:"10%", justifyContent: "center"}}>
                    <MaterialIcons name={"chevron-right"} size={24} color={ColorManager.primary}/>
                </View>
            </View>
        </TouchableOpacity>
    )
}