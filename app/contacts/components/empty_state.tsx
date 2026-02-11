import { EmptyContacts } from "@/assets/svg/empty-contacts";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/atoms/MerkenButton";


export default function EmptyStateContacts() {
    const router = useRouter();
    
    return (
        <View style={{ justifyContent: "center", alignItems: "center", paddingTop: 100 }}>
            <View style={{height: 112, width: 112}}>
            <EmptyContacts />
            </View>
            <Text style={ styles.title }>Aun no tienes contactos agregados</Text>
            <Text style={ styles.text_normal }>Agrega un contacto a quien le harás envíos con cierta regularidad</Text>
            <View style={{width: 229, marginTop: 16}}>
                <Button text={"+ Agregar contacto"} onPress={()=>{router.push('/contacts/addContacts/step1' as any)}}/>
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
})