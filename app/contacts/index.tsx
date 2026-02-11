import ContactsView from "@/app/contacts/components/contacts_view";
import EmptyStateContacts from "@/app/contacts/components/empty_state";
import Appbar from "@/components/ui/molecules/appbar";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import useContactsStore from "@/stores/contacts/contacts";
import { useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ContactsScreen() {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation()
    const router = useRouter();
    const {getContacts, contacts, loading} = useContactsStore();
    
    useEffect(()=>{
        getContacts();
    },[])

    useEffect(() => {
        console.log(contacts)
    }, [contacts]);
    
    return (
        <View style={{flex: 1, paddingBottom: insets.bottom, paddingStart: insets.left, paddingEnd: insets.right}}>
            <Appbar
                title={"Mis Contactos"}
                onBack={navigation.goBack}
                rightIcon={"add"}
                onRightPress={() => router.push('/contacts/addContacts/step1' as any)}
            />
            <View style={{flex: 1}}>
                <LoadingContainer loading={!!loading}>
                    {contacts?.length ?
                        <ContactsView contacts={contacts}/>
                        :
                        <EmptyStateContacts/>
                    }
                </LoadingContainer>
            </View>
        </View>
    );
}