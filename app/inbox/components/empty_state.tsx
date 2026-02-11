import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";
import {EmptyInbox} from "@/assets/svg/empty-inbox";
import { Button } from "@/components/ui/atoms/MerkenButton";
import {Mailbox} from "@/assets/svg/inbox";
import {useRouter} from "expo-router";

export default function EmptyStateInbox() {
    const router = useRouter();
    return (
        <View style={{ justifyContent: "center", alignItems: "center", paddingTop: 100 }}>
            <View style={{height: 112, width: 112}}>
                <EmptyInbox />
            </View>
            <Text style={ styles.title }>Aún no tienes tus casillas registradas</Text>
            <Text style={ styles.text_normal }>Agrega tus casillas para realizar más rápido tus envíos</Text>
            <View style={{width: 229, marginTop: 16}}>
                <Button text={"+ Agregar una casilla"} onPress={() => router.push("/inbox/addInbox")}/>
            </View>
            <Text style={ [styles.text_minimal] }>¿No tienes casilla? Solicítala aquí</Text>
            <TouchableOpacity onPress={() => router.push("/inbox/requestInbox")}>
            <View style={{flexDirection: "row", marginTop: 16, padding: 8, alignContent: "center", justifyContent: "center"}}>
                    <Mailbox/>
                        <Text style={styles.text_button}>Solicitar casilla</Text>
                </View>
            </TouchableOpacity>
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
    },
    text_minimal:{
        marginTop: 48,
        marginHorizontal: 16,
        fontFamily: "Roboto_400Regular",
        fontSize: 14,
        textAlign: "center",
        lineHeight: 21,
        letterSpacing: 0.25,
        color: "#676767"
    },
    text_button:{
        color: "#D61500",
        marginStart: 8,
        fontFamily: "Roboto_500Medium",
        fontSize: 14,
        textAlign: "center",
        letterSpacing: 0.5,
        textAlignVertical: "bottom",
    }
});