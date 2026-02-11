import useContactsStore from "@/stores/contacts/contacts";
import { Stack } from 'expo-router';
import React, { useEffect } from "react";

export default function ContactsLayout() {
    const {getContacts, contacts} = useContactsStore();
    
    useEffect(()=>{
        getContacts();
    },[])

    useEffect(() => {
        console.log(contacts)
    }, [contacts]);
    
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        />
    );
}