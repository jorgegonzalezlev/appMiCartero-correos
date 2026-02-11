import React from "react";
import {View, Text, StyleSheet} from "react-native";
import {EmptyAddress} from "@/assets/svg/empty-address";
import { Button } from "@/components/ui/atoms/MerkenButton";
import {useRouter} from "expo-router";

export default function EmptyStateAddress() {
    const router = useRouter()
    return (
        <View style={{ justifyContent: "center", alignItems: "center", paddingTop: 100 }}>
            <View style={{height: 112, width: 112}}>
                <EmptyAddress />
            </View>
            <Text style={ styles.title }>Aun no tienes direcciones agregadas</Text>
            <Text style={ styles.text_normal }>Agrega tus direcciones para realizar más rápido tus envíos</Text>
            <View style={{width: 229, marginTop: 16}}>
                <Button text={"+ Agregar dirección"} onPress={()=>{router.push("/address/addAddress")}}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        marginTop: 32,
        marginHorizontal: 16,
        fontFamily: "Roboto_500Medium",
        fontSize: 16,
        letterSpacing: 0.1,
        textAlign: "center"
    },
    text_normal:{
        marginTop: 16,
        marginHorizontal: 16,
        fontFamily: "Roboto_400Regular",
        fontSize: 16,
        textAlign: "center",
        lineHeight: 28
    }
});